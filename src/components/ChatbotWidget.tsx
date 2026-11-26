import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  MessageSquare,
  Minus,
  Phone,
  Send,
  X,
} from 'lucide-react';
import { COMPANY_INFO, getWhatsAppEnquiryUrl } from '../data/company';
import { validateIndianMobile } from '../utils/phoneValidation';

export interface ChatLeadSession {
  enquiryId: string;
  conversationId: string;
  customerName: string;
  aiConfigured: boolean;
}

export interface ChatUiMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  mode?: 'system' | 'gemini' | 'fallback';
  showContactActions?: boolean;
  suggestQuote?: boolean;
}

interface ChatbotWidgetProps {
  isOpen: boolean;
  session: ChatLeadSession | null;
  messages: ChatUiMessage[];
  onRegistered: (session: ChatLeadSession, initialMessages: ChatUiMessage[]) => void;
  onAppendMessages: (newMessages: ChatUiMessage[]) => void;
  onMinimize: () => void;
  onClose: () => void;
}

const QUICK_REPLIES = [
  'Explore Products',
  'Measuring Instruments',
  'Cutting Tools',
  'Engineering Gauges',
  'Request a Quotation',
  'Speak to Our Team',
];

function WhatsAppMiniIcon() {
  return (
    <svg viewBox="0 0 32 32" className="w-3.5 h-3.5 fill-current shrink-0" aria-hidden="true">
      <path d="M16.002 3.2C8.943 3.2 3.2 8.943 3.2 16.002c0 2.256.588 4.458 1.706 6.398L3.092 28.8l6.558-1.72a12.74 12.74 0 0 0 6.352 1.684h.005c7.057 0 12.797-5.742 12.797-12.801 0-3.42-1.331-6.634-3.75-9.054A12.715 12.715 0 0 0 16.002 3.2Zm7.466 18.21c-.315.887-1.825 1.694-2.536 1.797-.646.096-1.464.136-2.362-.15-.544-.174-1.242-.403-2.137-.79-3.761-1.624-6.218-5.409-6.405-5.657-.188-.248-1.53-2.036-1.53-3.884 0-1.849.969-2.757 1.312-3.133.344-.376.751-.47 1.001-.47.25 0 .5.002.719.013.231.012.54-.088.844.644.313.752 1.063 2.598 1.157 2.786.094.188.156.407.031.657-.125.25-.188.407-.375.626-.188.219-.395.489-.563.657-.188.188-.383.392-.165.768.219.376.973 1.606 2.09 2.601 1.436 1.281 2.647 1.678 3.022 1.866.375.188.594.157.813-.094.219-.25.938-1.095 1.188-1.47.25-.376.5-.313.844-.188.344.125 2.188 1.032 2.563 1.22.375.188.625.282.719.438.094.157.094.908-.22 1.795Z" />
    </svg>
  );
}

export function ChatbotWidget({
  isOpen,
  session,
  messages,
  onRegistered,
  onAppendMessages,
  onMinimize,
  onClose,
}: ChatbotWidgetProps) {
  // Lead registration state (memory only — never persisted in browser localStorage)
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(false);
  const [hp, setHp] = useState('');
  const [regErrors, setRegErrors] = useState<{ name?: string; phone?: string; consent?: string }>({});
  const [regStatus, setRegStatus] = useState<'idle' | 'submitting' | 'error'>('idle');
  const [regServerError, setRegServerError] = useState('');

  // Chat composer state
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const [chatError, setChatError] = useState('');

  const scrollEndRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const chatInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => {
      if (!session) {
        nameInputRef.current?.focus();
      } else {
        chatInputRef.current?.focus();
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [isOpen, session]);

  useEffect(() => {
    if (!isOpen || !session) return;
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [isOpen, session, messages.length, sending]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        onMinimize();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onMinimize]);

  if (!isOpen) return null;

  async function handleLeadSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmedName = name.replace(/\s+/g, ' ').trim();
    const nextErrors: { name?: string; phone?: string; consent?: string } = {};

    if (trimmedName.length < 2 || trimmedName.length > 100) {
      nextErrors.name = 'Please enter your full name (minimum 2 characters).';
    }

    const phoneCheck = validateIndianMobile(phone);
    if (!phoneCheck.valid) {
      nextErrors.phone = phoneCheck.error;
    }

    if (!consent) {
      nextErrors.consent = 'Please agree to be contacted by Sunrise Enterprises to start the chat.';
    }

    setRegErrors(nextErrors);
    setRegServerError('');
    if (Object.keys(nextErrors).length > 0) return;

    setRegStatus('submitting');
    try {
      const pageUrl = `${window.location.pathname}${window.location.search}`;
      const res = await fetch('/api/chat/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          phone: phone.trim(),
          consent: true,
          pageUrl,
          hp,
        }),
      });

      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok || !data?.conversationId) {
        if (data?.errors) {
          setRegErrors(data.errors);
        }
        setRegStatus('error');
        setRegServerError(
          data?.message ||
            'Unable to connect to the registration service. Please call +(91)-9916032463 or use WhatsApp.'
        );
        return;
      }

      const initialMessages: ChatUiMessage[] =
        Array.isArray(data.messages) && data.messages.length > 0
          ? data.messages
          : [
              {
                id: 'welcome-msg',
                role: 'assistant',
                content:
                  data.greeting ||
                  `Thank you, ${data.customerName}! Welcome to Sunrise Enterprises. How can we help you today?`,
                timestamp: new Date().toISOString(),
                mode: 'system',
              },
            ];

      setRegStatus('idle');
      onRegistered(
        {
          enquiryId: data.enquiryId,
          conversationId: data.conversationId,
          customerName: data.customerName,
          aiConfigured: Boolean(data.aiConfigured),
        },
        initialMessages
      );
    } catch {
      setRegStatus('error');
      setRegServerError(
        'Server unavailable right now. Your details could not be saved — please call +(91)-9916032463 or message on WhatsApp.'
      );
    }
  }

  async function sendMessageText(rawText: string) {
    if (!session || sending) return;
    const text = rawText.replace(/\s+/g, ' ').trim();
    if (!text) return;

    setChatError('');
    setDraft('');
    setSending(true);

    const optimisticUser: ChatUiMessage = {
      id: `local-user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toISOString(),
      mode: 'system',
    };
    onAppendMessages([optimisticUser]);

    try {
      const res = await fetch('/api/chat/message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conversationId: session.conversationId,
          message: text,
        }),
      });

      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok || !data?.reply) {
        setChatError(
          data?.message ||
            'Unable to get a response right now. Please connect with our team on WhatsApp or call +(91)-9916032463.'
        );
        setSending(false);
        return;
      }

      const assistantReply: ChatUiMessage = {
        id: data.messageId || `assistant-${Date.now()}`,
        role: 'assistant',
        content: data.reply,
        timestamp: new Date().toISOString(),
        mode: data.mode,
        showContactActions: Boolean(data.showContactActions),
        suggestQuote: Boolean(data.suggestQuote),
      };
      onAppendMessages([assistantReply]);
    } catch {
      setChatError(
        'Connection error while sending your message. You can reach our Bengaluru desk on WhatsApp or call +(91)-9916032463.'
      );
    } finally {
      setSending(false);
    }
  }

  function handleSendSubmit(e: FormEvent) {
    e.preventDefault();
    void sendMessageText(draft);
  }

  function handleInputKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendMessageText(draft);
    }
  }

  return (
    <div
      role="dialog"
      aria-label="Sunrise Enterprises AI Product Assistant"
      aria-modal="false"
      className="fixed inset-x-2 bottom-2 sm:inset-auto sm:bottom-6 sm:right-6 z-50 w-auto sm:w-[400px] h-[min(600px,calc(100dvh-1rem))] sm:h-[min(620px,calc(100dvh-3rem))] flex flex-col rounded-2xl bg-white border border-[#DCE5EF] shadow-[0_24px_60px_rgba(7,25,46,0.28)] overflow-hidden banner-fade-up"
    >
      {/* Header */}
      <div className="shrink-0 bg-[#07192E] text-white border-t-4 border-t-[#F48221] px-4 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="bg-white rounded-md px-1.5 py-1 shrink-0 shadow-sm">
            <img
              src={COMPANY_INFO.logoUrl}
              alt="Sunrise Enterprises"
              width={5916}
              height={3117}
              className="h-6 w-auto object-contain"
            />
          </div>
          <div className="min-w-0">
            <h2 className="text-sm font-bold text-white truncate">Sunrise Enterprises</h2>
            <p className="text-[11px] text-slate-300 truncate">
              Industrial Tools Assistant · Bengaluru
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onMinimize}
            aria-label="Minimize chat window"
            title="Minimize"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <Minus className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close chat window"
            title="Close"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Body: Step 1 Lead Collection vs Step 2 AI Conversation */}
      {!session ? (
        <div className="flex-1 overflow-y-auto p-5 bg-[#F3F7FB] flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0065B3]">
                <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Technical Enquiry Desk</span>
              </div>
              <h3 className="text-lg font-bold text-[#07192E] leading-snug">
                Welcome to Sunrise Enterprises!
              </h3>
              <p className="text-sm text-[#4A5565] leading-relaxed">
                Your industrial tools and precision engineering partner in Bengaluru.
              </p>
            </div>

            {regStatus === 'error' && regServerError && (
              <div
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 p-3 flex items-start gap-2.5 text-xs text-red-800"
              >
                <AlertCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-2">
                  <p>{regServerError}</p>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={COMPANY_INFO.phones[0].href}
                      className="inline-flex items-center gap-1 font-semibold text-[#0065B3] hover:underline"
                    >
                      <Phone className="w-3 h-3" />
                      Call {COMPANY_INFO.phones[0].display}
                    </a>
                    <a
                      href={getWhatsAppEnquiryUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline"
                    >
                      <WhatsAppMiniIcon />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handleLeadSubmit} noValidate className="bg-white rounded-xl border border-[#DCE5EF] p-4 space-y-4 shadow-xs">
              {/* Honeypot anti-spam field */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="chat-hp">Leave this empty</label>
                <input
                  id="chat-hp"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={hp}
                  onChange={(e) => setHp(e.target.value)}
                />
              </div>

              <div>
                <label htmlFor="chat-lead-name" className="block text-xs font-semibold text-[#231F20] mb-1.5">
                  Your Name <span className="text-[#F15A23]">*</span>
                </label>
                <input
                  ref={nameInputRef}
                  id="chat-lead-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (regErrors.name) setRegErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Enter your full name"
                  className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-[#231F20] placeholder:text-[#647080] transition-colors ${
                    regErrors.name ? 'border-red-400' : 'border-[#DCE5EF] focus:border-[#0065B3]'
                  }`}
                  required
                />
                {regErrors.name && <p className="mt-1 text-xs text-red-700">{regErrors.name}</p>}
              </div>

              <div>
                <label htmlFor="chat-lead-phone" className="block text-xs font-semibold text-[#231F20] mb-1.5">
                  Mobile Number <span className="text-[#F15A23]">*</span>
                </label>
                <input
                  id="chat-lead-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel-national"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (regErrors.phone) setRegErrors((prev) => ({ ...prev, phone: undefined }));
                  }}
                  placeholder="Enter your mobile number"
                  className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-[#231F20] placeholder:text-[#647080] tabular-nums transition-colors ${
                    regErrors.phone ? 'border-red-400' : 'border-[#DCE5EF] focus:border-[#0065B3]'
                  }`}
                  required
                />
                <p className="mt-1 text-[11px] text-[#647080]">10-digit Indian mobile or +91 format</p>
                {regErrors.phone && <p className="mt-1 text-xs text-red-700">{regErrors.phone}</p>}
              </div>

              <div className="space-y-1.5">
                <label className="flex items-start gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => {
                      setConsent(e.target.checked);
                      if (regErrors.consent) setRegErrors((prev) => ({ ...prev, consent: undefined }));
                    }}
                    className="mt-0.5 w-4 h-4 rounded border-[#DCE5EF] text-[#0065B3] accent-[#0065B3] shrink-0"
                    required
                  />
                  <span className="text-xs text-[#4A5565] leading-relaxed">
                    I agree to be contacted by Sunrise Enterprises regarding my enquiry.
                  </span>
                </label>
                {regErrors.consent && <p className="text-xs text-red-700">{regErrors.consent}</p>}
              </div>

              <button
                type="submit"
                disabled={regStatus === 'submitting'}
                className="w-full btn-brand-primary py-2.5 px-4 text-sm cursor-pointer disabled:opacity-60"
              >
                {regStatus === 'submitting' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Starting Chat...</span>
                  </>
                ) : (
                  <>
                    <span>Start Chat</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </>
                )}
              </button>

              <p className="text-[11px] text-[#647080] leading-relaxed">
                By starting this chat, your name, mobile number, and enquiry messages are saved solely to assist with your product request under our{' '}
                <Link
                  to="/privacy-policy/"
                  onClick={onMinimize}
                  className="text-[#0065B3] font-medium hover:underline"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </form>
          </div>

          <div className="pt-2 border-t border-[#DCE5EF] flex items-center justify-between gap-2 text-xs text-[#4A5565]">
            <a
              href={COMPANY_INFO.phones[0].href}
              className="inline-flex items-center gap-1.5 font-medium text-[#0065B3] hover:text-[#004E8C] tabular-nums"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{COMPANY_INFO.phones[0].display}</span>
            </a>
            <a
              href={getWhatsAppEnquiryUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-[#15803D] hover:text-[#166534]"
            >
              <WhatsAppMiniIcon />
              <span>WhatsApp Desk</span>
            </a>
          </div>
        </div>
      ) : (
        <>
          {/* Active Registered Banner */}
          <div className="shrink-0 bg-[#F3F7FB] border-b border-[#DCE5EF] px-4 py-2 flex items-center justify-between gap-2 text-[11px] text-[#4A5565]">
            <span className="inline-flex items-center gap-1.5 truncate">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
              <span className="truncate font-medium text-[#231F20]">{session.customerName}</span>
            </span>
            <span className="font-mono tabular-nums text-[#647080] shrink-0">
              {session.enquiryId}
            </span>
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-white">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} gap-1.5`}
                >
                  <div
                    className={`max-w-[88%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                      isUser
                        ? 'bg-[#0065B3] text-white rounded-br-xs'
                        : 'bg-[#F3F7FB] text-[#231F20] border border-[#DCE5EF] rounded-bl-xs'
                    }`}
                  >
                    {msg.content}
                  </div>

                  {!isUser && (msg.showContactActions || msg.suggestQuote) && (
                    <div className="flex flex-wrap items-center gap-1.5 max-w-[92%] pt-0.5">
                      {msg.suggestQuote && (
                        <Link
                          to="/request-a-quote/"
                          onClick={onMinimize}
                          className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-md bg-[#EBF4FC] text-[#0065B3] hover:bg-[#dcebfa] transition-colors"
                        >
                          <span>Request a Quote</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      )}
                      {msg.showContactActions && (
                        <>
                          <a
                            href={getWhatsAppEnquiryUrl()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100 transition-colors"
                          >
                            <WhatsAppMiniIcon />
                            <span>WhatsApp</span>
                          </a>
                          <a
                            href={COMPANY_INFO.phones[0].href}
                            className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-md bg-white text-[#231F20] border border-[#DCE5EF] hover:border-[#0065B3] hover:text-[#0065B3] transition-colors tabular-nums"
                          >
                            <Phone className="w-3 h-3" />
                            <span>Call Sales</span>
                          </a>
                        </>
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            {sending && (
              <div className="flex items-start">
                <div className="rounded-xl rounded-bl-xs bg-[#F3F7FB] border border-[#DCE5EF] px-3.5 py-2.5 text-xs text-[#4A5565] inline-flex items-center gap-2">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#0065B3]" aria-hidden="true" />
                  <span>Sunrise Assistant is replying...</span>
                </div>
              </div>
            )}

            {/* Suggested Quick-Reply Controls (Always accessible after initial greeting, highlighted when few messages) */}
            {!sending && messages.length <= 2 && (
              <div className="pt-1 space-y-1.5">
                <p className="text-[11px] font-medium text-[#647080]">Quick enquiry topics:</p>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_REPLIES.map((label) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => void sendMessageText(label)}
                      className="px-2.5 py-1.5 text-xs font-medium rounded-lg border border-[#DCE5EF] bg-[#F3F7FB] text-[#07192E] hover:border-[#0065B3] hover:bg-[#EBF4FC] hover:text-[#0065B3] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {chatError && (
              <div
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800 space-y-2"
              >
                <p>{chatError}</p>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={getWhatsAppEnquiryUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline"
                  >
                    <WhatsAppMiniIcon />
                    WhatsApp Team
                  </a>
                  <a
                    href={COMPANY_INFO.phones[0].href}
                    className="inline-flex items-center gap-1 font-semibold text-[#0065B3] hover:underline"
                  >
                    <Phone className="w-3 h-3" />
                    Call {COMPANY_INFO.phones[0].display}
                  </a>
                </div>
              </div>
            )}

            <div ref={scrollEndRef} />
          </div>

          {/* Input Footer */}
          <div className="shrink-0 border-t border-[#DCE5EF] bg-[#F3F7FB] p-3 space-y-2">
            <form onSubmit={handleSendSubmit} className="flex items-center gap-2">
              <input
                ref={chatInputRef}
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Ask about tools, gauges, or quotes..."
                maxLength={1000}
                disabled={sending}
                aria-label="Type your product enquiry"
                className="flex-1 min-w-0 px-3.5 py-2.5 text-sm bg-white border border-[#DCE5EF] focus:border-[#0065B3] rounded-lg text-[#231F20] placeholder:text-[#647080] transition-colors"
              />
              <button
                type="submit"
                disabled={sending || !draft.trim()}
                aria-label="Send message"
                className="btn-brand-primary h-10 w-10 p-0 shrink-0 disabled:opacity-50 cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
            <p className="text-[10px] text-[#647080] leading-tight">
              AI product guidance only. Formal quotations are confirmed by Sunrise Enterprises, Bengaluru.
            </p>
          </div>
        </>
      )}
    </div>
  );
}
