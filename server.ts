import express from 'express';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { generateSunriseChatReply, isGeminiConfigured, type ChatTurn } from './server/sunriseKnowledge';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

interface EnquiryPayload {
  name: string;
  companyName?: string;
  phone: string;
  email: string;
  productRequirement: string;
  quantityOrSpec?: string;
  deliveryArea?: string;
  message: string;
  sourcePage?: string;
}

const DATA_DIR = path.resolve(__dirname, 'data');
const ENQUIRIES_FILE = path.join(DATA_DIR, 'enquiries.json');
const VISITOR_STATS_FILE = path.join(DATA_DIR, 'visitor-stats.json');
const CHAT_LEADS_FILE = path.join(DATA_DIR, 'chat-leads.json');

interface ChatMessageRecord {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  mode: 'system' | 'gemini' | 'fallback';
}

interface ChatLeadRecord {
  enquiryId: string;
  conversationId: string;
  customerName: string;
  phoneNormalized: string;
  consent: true;
  consentText: string;
  createdAt: string;
  updatedAt: string;
  landingPageUrl: string;
  source: 'ai-chatbot';
  messages: ChatMessageRecord[];
}

const LEAD_DEDUP_MS = 12 * 60 * 60 * 1000;
const MAX_CHAT_MESSAGES_PER_SESSION = 30;
const ipRateBuckets = new Map<string, number[]>();

function getClientIp(req: express.Request): string {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.trim()) {
    return fwd.split(',')[0].trim();
  }
  return req.ip || req.socket.remoteAddress || 'unknown';
}

function checkRateLimit(bucketKey: string, maxHits: number, windowMs: number): boolean {
  const now = Date.now();
  const prev = ipRateBuckets.get(bucketKey) || [];
  const active = prev.filter((ts) => now - ts < windowMs);
  if (active.length >= maxHits) {
    ipRateBuckets.set(bucketKey, active);
    return false;
  }
  active.push(now);
  ipRateBuckets.set(bucketKey, active);
  if (ipRateBuckets.size > 5000) {
    for (const [k, list] of ipRateBuckets.entries()) {
      const kept = list.filter((ts) => now - ts < windowMs);
      if (kept.length === 0) ipRateBuckets.delete(k);
      else ipRateBuckets.set(k, kept);
    }
  }
  return true;
}

function normalizeIndianMobile(raw: unknown): { valid: true; normalized: string } | { valid: false; error: string } {
  const input = typeof raw === 'string' ? raw.trim() : '';
  if (!input) {
    return { valid: false, error: 'Mobile number is required.' };
  }
  if (/[^0-9+\s()-]/.test(input)) {
    return { valid: false, error: 'Please enter a valid 10-digit Indian mobile number (optional +91).' };
  }
  let digits = input.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }
  if (digits.length !== 10 || !/^[6-9]\d{9}$/.test(digits) || /^(\d)\1{9}$/.test(digits)) {
    return {
      valid: false,
      error: 'Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9 (or +91 format).',
    };
  }
  return { valid: true, normalized: `+91${digits}` };
}

function sanitizePageUrl(raw: unknown): string {
  if (typeof raw !== 'string') return '/';
  const cleaned = raw.replace(/[\r\n\t\0]/g, '').trim().slice(0, 500);
  if (!cleaned) return '/';
  if (cleaned.startsWith('/') || /^https?:\/\//i.test(cleaned)) {
    return cleaned;
  }
  return '/';
}

async function readChatLeads(): Promise<ChatLeadRecord[]> {
  await fs.promises.mkdir(DATA_DIR, { recursive: true });
  if (!fs.existsSync(CHAT_LEADS_FILE)) {
    await writeJsonAtomic(CHAT_LEADS_FILE, []);
    return [];
  }
  const raw = await fs.promises.readFile(CHAT_LEADS_FILE, 'utf8');
  const parsed = JSON.parse(raw);
  return Array.isArray(parsed) ? (parsed as ChatLeadRecord[]) : [];
}

const SESSION_DEDUP_MS = 12 * 60 * 60 * 1000; // 12 hours
const MAX_STORED_SESSIONS = 2000;
const BOT_UA_REGEX = /bot|crawl|spider|slurp|curl|wget|headless|lighthouse|python-requests|go-http-client|uptime|pingdom|monitoring/i;

interface VisitorStatsFile {
  totalVisits: number;
  updatedAt: string;
  recentSessions: Record<string, number>;
}

let fileWriteQueue: Promise<void> = Promise.resolve();

function enqueueWrite<T>(task: () => Promise<T>): Promise<T> {
  const next = fileWriteQueue.then(task, task);
  fileWriteQueue = next.then(
    () => undefined,
    () => undefined
  );
  return next;
}

async function writeJsonAtomic(targetFile: string, data: unknown) {
  await fs.promises.mkdir(DATA_DIR, { recursive: true });
  const tempFile = `${targetFile}.${process.pid}.${Date.now()}.tmp`;
  await fs.promises.writeFile(tempFile, JSON.stringify(data, null, 2), 'utf8');
  await fs.promises.rename(tempFile, targetFile);
}

function ensureDataFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(ENQUIRIES_FILE)) {
    fs.writeFileSync(ENQUIRIES_FILE, JSON.stringify([], null, 2), 'utf8');
  }
}

async function readVisitorStats(): Promise<VisitorStatsFile> {
  await fs.promises.mkdir(DATA_DIR, { recursive: true });
  if (!fs.existsSync(VISITOR_STATS_FILE)) {
    const initial: VisitorStatsFile = {
      totalVisits: 0,
      updatedAt: new Date().toISOString(),
      recentSessions: {},
    };
    await writeJsonAtomic(VISITOR_STATS_FILE, initial);
    return initial;
  }

  const raw = await fs.promises.readFile(VISITOR_STATS_FILE, 'utf8');
  const parsed = JSON.parse(raw) as Partial<VisitorStatsFile>;
  return {
    totalVisits: typeof parsed.totalVisits === 'number' && Number.isFinite(parsed.totalVisits) && parsed.totalVisits >= 0
      ? Math.floor(parsed.totalVisits)
      : 0,
    updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
    recentSessions: parsed.recentSessions && typeof parsed.recentSessions === 'object' ? parsed.recentSessions : {},
  };
}

function validateEnquiry(body: unknown): { valid: true; data: EnquiryPayload } | { valid: false; errors: Record<string, string> } {
  const b = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;
  const errors: Record<string, string> = {};

  const name = typeof b.name === 'string' ? b.name.trim() : '';
  const companyName = typeof b.companyName === 'string' ? b.companyName.trim() : '';
  const phone = typeof b.phone === 'string' ? b.phone.trim() : '';
  const email = typeof b.email === 'string' ? b.email.trim() : '';
  const productRequirement = typeof b.productRequirement === 'string' ? b.productRequirement.trim() : '';
  const quantityOrSpec = typeof b.quantityOrSpec === 'string' ? b.quantityOrSpec.trim() : '';
  const deliveryArea = typeof b.deliveryArea === 'string' ? b.deliveryArea.trim() : '';
  const message = typeof b.message === 'string' ? b.message.trim() : '';
  const sourcePage = typeof b.sourcePage === 'string' ? b.sourcePage.trim() : '';

  if (name.length < 2 || name.length > 120) {
    errors.name = 'Please enter your full name (2–120 characters).';
  }
  const digitsOnly = phone.replace(/[^\d+]/g, '');
  if (digitsOnly.length < 7 || digitsOnly.length > 18) {
    errors.phone = 'Please enter a valid contact phone number.';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email) || email.length > 160) {
    errors.email = 'Please enter a valid business or personal email address.';
  }
  if (productRequirement.length < 2 || productRequirement.length > 300) {
    errors.productRequirement = 'Please specify the tool, gauge, or product requirement.';
  }
  if (message.length < 5 || message.length > 3000) {
    errors.message = 'Please provide brief details about your requirement (at least 5 characters).';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    data: {
      name,
      companyName: companyName || undefined,
      phone,
      email,
      productRequirement,
      quantityOrSpec: quantityOrSpec || undefined,
      deliveryArea: deliveryArea || undefined,
      message,
      sourcePage: sourcePage || undefined,
    },
  };
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'sunrise-enterprises-web' });
  });

  app.get('/api/visitor-count', async (_req, res) => {
    try {
      const stats = await readVisitorStats();
      return res.json({
        ok: true,
        count: stats.totalVisits,
        updatedAt: stats.updatedAt,
      });
    } catch (error) {
      console.error('Failed to read visitor count:', error);
      return res.status(500).json({ ok: false, message: 'Visitor counter unavailable.' });
    }
  });

  app.post('/api/visitor-count', async (req, res) => {
    try {
      const userAgent = String(req.headers['user-agent'] || '');
      const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;
      const rawSessionId = typeof body.sessionId === 'string' ? body.sessionId.trim() : '';
      const validSessionId = /^[a-zA-Z0-9_-]{8,64}$/.test(rawSessionId) ? rawSessionId : '';

      if (BOT_UA_REGEX.test(userAgent)) {
        const current = await readVisitorStats();
        return res.json({ ok: true, count: current.totalVisits, incremented: false });
      }

      const result = await enqueueWrite(async () => {
        const stats = await readVisitorStats();
        const now = Date.now();

        // Prune expired sessions
        const prunedSessions: Record<string, number> = {};
        for (const [sid, ts] of Object.entries(stats.recentSessions)) {
          if (typeof ts === 'number' && now - ts < SESSION_DEDUP_MS) {
            prunedSessions[sid] = ts;
          }
        }

        // Enforce cap on stored session IDs
        const entries = Object.entries(prunedSessions);
        if (entries.length > MAX_STORED_SESSIONS) {
          entries.sort((a, b) => b[1] - a[1]);
          for (const [oldSid] of entries.slice(MAX_STORED_SESSIONS)) {
            delete prunedSessions[oldSid];
          }
        }

        if (validSessionId && prunedSessions[validSessionId]) {
          return { count: stats.totalVisits, updatedAt: stats.updatedAt, incremented: false };
        }

        const updatedAt = new Date(now).toISOString();
        const nextTotal = stats.totalVisits + 1;
        if (validSessionId) {
          prunedSessions[validSessionId] = now;
        }

        await writeJsonAtomic(VISITOR_STATS_FILE, {
          totalVisits: nextTotal,
          updatedAt,
          recentSessions: prunedSessions,
        });

        return { count: nextTotal, updatedAt, incremented: true };
      });

      return res.json({
        ok: true,
        count: result.count,
        updatedAt: result.updatedAt,
        incremented: result.incremented,
      });
    } catch (error) {
      console.error('Failed to update visitor count:', error);
      return res.status(500).json({ ok: false, message: 'Unable to update visitor count.' });
    }
  });

  app.post('/api/enquiries', async (req, res) => {
    const validation = validateEnquiry(req.body);
    if (!validation.valid) {
      return res.status(400).json({
        ok: false,
        message: 'Please review the highlighted fields and try again.',
        errors: validation.errors,
      });
    }

    const referenceId = `SE-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    const record = {
      referenceId,
      receivedAt: new Date().toISOString(),
      ...validation.data,
    };

    try {
      await enqueueWrite(async () => {
        ensureDataFile();
        const raw = await fs.promises.readFile(ENQUIRIES_FILE, 'utf8');
        const existing = JSON.parse(raw);
        const list = Array.isArray(existing) ? existing : [];
        list.push(record);
        await writeJsonAtomic(ENQUIRIES_FILE, list);
      });

      // Optional webhook forwarding (SMTP relay / CRM / Zapier / ERP) when configured in server env
      const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
      let forwarded = false;
      if (webhookUrl && webhookUrl.startsWith('http')) {
        try {
          const hookRes = await fetch(webhookUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(record),
            signal: AbortSignal.timeout(5000),
          });
          forwarded = hookRes.ok;
        } catch {
          forwarded = false;
        }
      }

      return res.status(201).json({
        ok: true,
        referenceId,
        receivedAt: record.receivedAt,
        forwarded,
        message: `Enquiry recorded under reference ${referenceId}. Our Bengaluru technical sales team will respond using your contact details.`,
      });
    } catch (error) {
      console.error('Failed to persist enquiry:', error);
      return res.status(500).json({
        ok: false,
        message: 'Unable to record your enquiry on the server right now. Please call +(91)-9916032463 or email contact@sunriseenterprise.net directly.',
      });
    }
  });

  app.get('/api/chat/status', (_req, res) => {
    res.json({ ok: true, aiConfigured: isGeminiConfigured() });
  });

  app.post('/api/chat/leads', async (req, res) => {
    const clientIp = getClientIp(req);
    if (!checkRateLimit(`lead:${clientIp}`, 8, 15 * 60 * 1000)) {
      return res.status(429).json({
        ok: false,
        message: 'Too many registration attempts from your connection. Please wait a few minutes or call +(91)-9916032463 directly.',
      });
    }

    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;

    // Honeypot anti-spam trap
    if (typeof body.hp === 'string' && body.hp.trim().length > 0) {
      return res.status(400).json({ ok: false, message: 'Submission rejected.' });
    }

    const errors: Record<string, string> = {};
    const rawName = typeof body.name === 'string' ? body.name.replace(/\s+/g, ' ').trim() : '';
    if (rawName.length < 2 || rawName.length > 100 || /[<>]/.test(rawName) || /https?:\/\//i.test(rawName)) {
      errors.name = 'Please enter your full name (2–100 characters).';
    }

    const phoneResult = normalizeIndianMobile(body.phone);
    if (!phoneResult.valid) {
      errors.phone = phoneResult.error;
    }

    if (body.consent !== true) {
      errors.consent = 'Please accept the consent checkbox to be contacted by Sunrise Enterprises.';
    }

    if (Object.keys(errors).length > 0 || !phoneResult.valid) {
      return res.status(400).json({
        ok: false,
        message: 'Please review the highlighted fields before starting the chat.',
        errors,
      });
    }

    const landingPageUrl = sanitizePageUrl(body.pageUrl);
    const consentText = 'I agree to be contacted by Sunrise Enterprises regarding my enquiry.';
    const nowIso = new Date().toISOString();
    const nowMs = Date.now();
    const normalizedPhone = phoneResult.normalized;
    const greeting = `Thank you, ${rawName}! Welcome to Sunrise Enterprises. How can we help you today?`;

    try {
      const saved = await enqueueWrite(async () => {
        const leads = await readChatLeads();
        const existing = leads.find((lead) => {
          if (lead.phoneNormalized !== normalizedPhone) return false;
          const age = nowMs - Date.parse(lead.updatedAt || lead.createdAt || '');
          return Number.isFinite(age) && age < LEAD_DEDUP_MS;
        });

        if (existing) {
          existing.customerName = rawName;
          existing.updatedAt = nowIso;
          if (landingPageUrl && existing.landingPageUrl !== landingPageUrl) {
            existing.landingPageUrl = landingPageUrl;
          }
          await writeJsonAtomic(CHAT_LEADS_FILE, leads);
          return {
            enquiryId: existing.enquiryId,
            conversationId: existing.conversationId,
            customerName: existing.customerName,
            greeting: `Thank you, ${existing.customerName}! Welcome to Sunrise Enterprises. How can we help you today?`,
            messages: existing.messages,
            deduplicated: true,
          };
        }

        const enquiryId = `SE-CHAT-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;
        const conversationId = crypto.randomBytes(16).toString('hex');
        const initialMessage: ChatMessageRecord = {
          id: `msg-${crypto.randomBytes(6).toString('hex')}`,
          role: 'assistant',
          content: greeting,
          timestamp: nowIso,
          mode: 'system',
        };

        const newLead: ChatLeadRecord = {
          enquiryId,
          conversationId,
          customerName: rawName,
          phoneNormalized: normalizedPhone,
          consent: true,
          consentText,
          createdAt: nowIso,
          updatedAt: nowIso,
          landingPageUrl,
          source: 'ai-chatbot',
          messages: [initialMessage],
        };

        leads.push(newLead);
        await writeJsonAtomic(CHAT_LEADS_FILE, leads);

        return {
          enquiryId,
          conversationId,
          customerName: rawName,
          greeting,
          messages: [initialMessage],
          deduplicated: false,
        };
      });

      return res.status(201).json({
        ok: true,
        enquiryId: saved.enquiryId,
        conversationId: saved.conversationId,
        customerName: saved.customerName,
        greeting: saved.greeting,
        messages: saved.messages,
        deduplicated: saved.deduplicated,
        aiConfigured: isGeminiConfigured(),
      });
    } catch (error) {
      console.error('Failed to persist chat lead:', error);
      return res.status(500).json({
        ok: false,
        message: 'Unable to save your registration right now. Please call +(91)-9916032463 or use WhatsApp directly.',
      });
    }
  });

  app.post('/api/chat/message', async (req, res) => {
    const clientIp = getClientIp(req);
    if (!checkRateLimit(`chat:${clientIp}`, 30, 10 * 60 * 1000)) {
      return res.status(429).json({
        ok: false,
        message: 'Too many messages in a short period. Please wait a moment or call +(91)-9916032463 directly.',
      });
    }

    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;
    const conversationId = typeof body.conversationId === 'string' ? body.conversationId.trim() : '';
    const message = typeof body.message === 'string' ? body.message.replace(/\s+/g, ' ').trim() : '';

    if (!/^[a-f0-9]{32}$/i.test(conversationId)) {
      return res.status(401).json({
        ok: false,
        message: 'Please register your name and mobile number before starting the chat.',
      });
    }
    if (!message || message.length > 1000) {
      return res.status(400).json({
        ok: false,
        message: 'Please enter a concise question (1–1000 characters).',
      });
    }

    try {
      const leadsSnapshot = await readChatLeads();
      const leadSnapshot = leadsSnapshot.find((l) => l.conversationId === conversationId);
      if (!leadSnapshot) {
        return res.status(401).json({
          ok: false,
          message: 'Lead registration required before sending messages.',
        });
      }

      const userTurnCount = leadSnapshot.messages.filter((m) => m.role === 'user').length;
      if (userTurnCount >= MAX_CHAT_MESSAGES_PER_SESSION) {
        return res.status(429).json({
          ok: false,
          message:
            'You have reached the chat message limit for this session. Please call +(91)-9916032463, message on WhatsApp, or submit a formal Request a Quote.',
        });
      }

      const history: ChatTurn[] = leadSnapshot.messages.map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const aiResult = await generateSunriseChatReply({
        customerName: leadSnapshot.customerName,
        history,
        userMessage: message,
      });

      const nowIso = new Date().toISOString();
      const userMsg: ChatMessageRecord = {
        id: `msg-${crypto.randomBytes(6).toString('hex')}`,
        role: 'user',
        content: message,
        timestamp: nowIso,
        mode: 'system',
      };
      const assistantMsg: ChatMessageRecord = {
        id: `msg-${crypto.randomBytes(6).toString('hex')}`,
        role: 'assistant',
        content: aiResult.reply,
        timestamp: new Date().toISOString(),
        mode: aiResult.mode,
      };

      await enqueueWrite(async () => {
        const currentLeads = await readChatLeads();
        const target = currentLeads.find((l) => l.conversationId === conversationId);
        if (target) {
          target.messages.push(userMsg, assistantMsg);
          target.updatedAt = assistantMsg.timestamp;
          await writeJsonAtomic(CHAT_LEADS_FILE, currentLeads);
        }
      });

      return res.json({
        ok: true,
        messageId: assistantMsg.id,
        reply: aiResult.reply,
        mode: aiResult.mode,
        aiConfigured: aiResult.aiConfigured,
        showContactActions: aiResult.showContactActions,
        suggestQuote: aiResult.suggestQuote,
      });
    } catch (error) {
      console.error('Chat message handling error:', error);
      return res.status(500).json({
        ok: false,
        message:
          'Unable to process your message right now. Please connect with our Bengaluru desk on WhatsApp or call +(91)-9916032463.',
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { maxAge: '7d' }));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Sunrise Enterprises server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server startup failed:', err);
  process.exit(1);
});
