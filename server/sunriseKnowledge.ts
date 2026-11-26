import { GoogleGenAI, ThinkingLevel } from '@google/genai';

export interface ChatTurn {
  role: 'user' | 'assistant';
  content: string;
}

export interface ChatReplyResult {
  reply: string;
  mode: 'gemini' | 'fallback';
  aiConfigured: boolean;
  showContactActions: boolean;
  suggestQuote: boolean;
}

const VERIFIED_KNOWLEDGE_BASE = `
COMPANY PROFILE (VERIFIED FROM sunriseenterprise.net):
- Name: Sunrise Enterprises ("House of Engineering Items")
- Established: 1985 in Bengaluru, Karnataka, India
- Founder: Mr. Murtaza Kalangi
- Leadership: Mr. Juzer Kalangi (B.E. Mechanical) & Mr. Hamza Kalangi (B.Com)
- Primary Address: No. 6, K.S Lane (Krishna Singh Lane), S.P. Road Cross, Bengaluru - 560002, Karnataka, India
- Secondary / Complex Address: No. 1/1, Yakoob Complex, S.P. Road 4th Cross, Dodpete, Nagarathpete, Bengaluru - 560002
- Verified Phone Numbers:
  * Primary Mobile Enquiries: +(91)-9916032463
  * Secondary Mobile Enquiries: +(91)-9886885827
  * Direct Landline: +(91)-(80)-41247853
- Verified Emails: contact@sunriseenterprise.net, mbkalangi@gmail.com
- Website Pages: Home (/), About Us (/about-us/), Products (/products/), Industries (/industries/), Authorizations & Certifications (/authorizations/), Downloads (/downloads/), Contact Us (/contact-us/), Request a Quote (/request-a-quote/), Privacy Policy (/privacy-policy/)

11 VERIFIED PRODUCT CATEGORIES & CORE ITEMS:
1. Precision Measuring Instruments (/products/precision-measuring-instruments/):
   - Outside Micrometers, Depth Micrometers, Digital Micrometers
   - Vernier Calipers, Digital Calipers, Dial Calipers
   - Dial Bore Gauges, Three-Point Inside Micrometers (Holtest), Inside Dia Measuring Instruments
   - Plunger Dial Indicators, Lever Dial Indicators, Magnetic Stands
   - Height Gauges, Depth Measuring Instruments, Slip Gauges, Radius Gauges, Digital Force Gauges (Imada), Hardness Testers, Surface Tables
2. Carbide Cutting Tools (/products/carbide-cutting-tools/):
   - Solid Carbide Endmills (2FL / 4FL / Square-End / Ball-Nose / Rougher)
   - Solid Carbide Drills, Through-Coolant Carbide Drills, Carbide Tipped Drills
   - Solid Carbide Reamers
   - Carbide Inserts & Insert Holders (custom-made tooling available to customer drawings)
3. Engineering Gauges (/products/engineering-gauges/):
   - Stainless Steel Scales & Folding Rules
   - Steel Protractors & Universal Bevel Protractors
   - Combination Try & Metric Squares (2PC / 4PC), Engineer's Squares, Spirit Levels
   - Screw Pitch Gauges, Acme & Radius Gauges, Feeler Gauges & Holders
   - Welding Gauges, Hi-Lo Gauges, Pipe Pit Gauges, Wire & Drill Gauges, CNC Tool Setting Gauges
4. Inspection Thread & Plain Gauges (/products/inspection-thread-plain-gauges/):
   - Go / No-Go Thread Plug Gauges, Thread Ring Gauges
   - Plain Plug Gauges, Plain Ring Gauges
   - Adjustable & Fixed Snap Gauges, Dial Snap Gauges, Measuring Pins
   - 3-Wire / 2-Wire Thread Measuring Units, Dial Comparator Stands, Pneumatic Air Gauge Units
5. HSS Cutting Tools (/products/hss-cutting-tools/):
   - HSS Twist Drills, Centre Drills, Ground Thread Taps & Dies, Reamers
   - HSS Endmills, Milling Cutters, Slitting Saws
   - Tungsten Carbide Rotary Burrs, JK HSS Tool Bits, Holesaw Cutters, HSS & Bimetallic Hacksaw Blades
6. Deburring Tools (/products/deburring-tools/):
   - CP Grat-Ex Hand Deburring Tools with Handles, Rigid Deburring Tools
   - Sheet / Rib Deburrer Sets, V-Shaped Sheet Deburrers, Key-Way-Slot Deburrer Sets
   - Countersink Tools, Replaceable Deburring Blades, Scraper Handles & Complete Deburring Tool Kits
7. Torque Tools & Accessories (/products/torque-tool-accessories/):
   - Click Type Torque Wrenches, Dial Type Torque Wrenches, Eclatorq Digital Torque Wrenches, Interchangeable Head Torque Wrenches
   - Click / Slip & Digital Torque Screwdrivers, Torque Multipliers
   - Chrome Vanadium (Cr-V) & Impact Sockets
8. Magnetic & Non-Magnetic Tools (/products/magnetic-non-magnetic-tools/):
   - Hardened & Ground Magnetic V-Blocks, V-Blocks with Clamps
   - Black Granite Surface Plates, Angle Plates, Parallel Blocks, Support Screw Jacks
   - Precision Grinding Vices, Sine Vices, Sine Bars, Sine Tables
   - Permanent Magnetic Lifters, Magnetic Sweepers, Heavy-Duty Dial Indicator Stands
9. Machine Tool Accessories (/products/machine-tool-accessories/):
   - BT / ISO / SK CNC Spindle Adaptors
   - ER Machine Collets, ER Nuts, ER Spanners
   - Optical & Mechanical Edge Finders, Dead Centres & Drill Sleeves, Tool Holder Locking Devices
10. NDT Instruments (/products/ndt-instruments/):
   - Elcometer Coating Thickness Gauges, Digital Portable Metal Hardness Testers, Shore Hardness Testers
   - Ultrasonic Wall Thickness Gauges, Vibration Meters
   - Non-Contact Tachometers & Stroboscopes, Infrared Thermometers & Temperature Meters
   - Fluke Digital Multimeters & Clamp Meters, Sound, pH & Moisture Meters
11. Hand Tools (/products/hand-tools/):
   - Adjustable & Combination Spanners, 32-Pc Socket Sets & Accessories, Pliers & Mini Pliers
   - Screwdrivers, Bits & Tool Sets, Pipe Wrenches, Heavy-Duty Bench Vices
   - Hammers, Clamps, Chisels, Punches, Allen Keys, Gear Pullers, Tool Trolleys, Non-Sparking Safety Tools

VERIFIED BRAND AUTHORIZATIONS & CERTIFICATES:
- Yamayo (Precision Measuring Instruments) — Authorised Sale Agent Certificate
- AIM Gauges (Thread Plug/Ring, Plain Plug/Ring, Snap Gauges, Measuring Pins) — Dealership Certificate
- CP Grat-Ex (Deburring Tools & Countersinks) — Authorized Distributor Certificate
- Kristeel / Kristeel-Shinwa (Engineering Gauges & Stainless Steel Scales) — Authorized Stockist Certificate
- ULTRA / Uptech Engineering (Magnetic V-Blocks, Lifters, Tool Room Products) — Authorized Dealer Certificate
- SMITH Tools (Industrial Bench Vices & Hand Tools) — Authorised Stockist Certificate
- Also supplies established brands featured in catalogue: Eclatorq (Digital Torque Wrenches), Elcometer (Coating Thickness Gauges), Fluke (Multimeters & Clamp Meters), JK (HSS Tool Bits), Unity (Thread Inspection).

BENGALURU INDUSTRIAL CORRIDORS SERVED & SECTORS:
- Sectors: Automobile & Automotive Components, Aerospace Manufacturing, Defence & Government Establishments, Sheet Metal Industries, Engineering Workshops & Tool Rooms, Polytechnic & Engineering Colleges.
- Corridors: Peenya Industrial Area, Bommasandra Industrial Area, Electronic City, Jigani Industrial Area, Bidadi Industrial Area, Whitefield & Mahadevapura, Rajajinagar & Yeshwanthpur, S.P. Road & Central Bengaluru, plus supply across India.
`;

const UNCERTAIN_FALLBACK_TEXT =
  'Thank you for your enquiry. Our Sunrise Enterprises team can confirm this information. Would you like to connect with our team on WhatsApp or phone?';

function getConfiguredApiKey(): string | null {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key || key === 'MY_GEMINI_API_KEY' || key.length < 12) {
    return null;
  }
  return key;
}

export function isGeminiConfigured(): boolean {
  return getConfiguredApiKey() !== null;
}

function buildSystemInstruction(customerName: string): string {
  return `You are the official Sunrise Enterprises B2B Sales & Product Enquiry Assistant on sunriseenterprise.net (Bengaluru, Karnataka, India).
Customer Name: ${customerName}

STRICT GROUNDING & HONESTY RULES:
1. Answer ONLY questions related to Sunrise Enterprises, industrial engineering tools, precision measuring instruments, cutting tools, gauges, torque tools, NDT instruments, workshop equipment, technical catalogues, quotations, and our Bengaluru location.
2. If the user asks something completely unrelated to Sunrise Enterprises or industrial engineering tools (e.g., general coding, entertainment, unrelated trivia, politics, medical advice), politely decline and invite them to ask about Sunrise Enterprises' industrial tools, catalogues, or quotation requests.
3. Rely strictly on the verified Sunrise Enterprises knowledge base below. NEVER invent prices, MRP, discount percentages, live inventory/stock counts, unverified specifications, delivery guarantees, or unverified brand authorizations.
4. Never claim that your reply is an official quotation. Formal quotations and pricing are issued only by Sunrise Enterprises' Bengaluru sales team.
5. If a visitor asks for exact pricing, live stock availability, unverified tolerances, or specifications not listed below, do not guess—say: "${UNCERTAIN_FALLBACK_TEXT}"
6. Sales flow when a visitor asks about a product:
   - Acknowledge their requirement clearly with verified product/brand details.
   - Ask 1–2 concise technical follow-up questions (e.g., measurement range, thread/size specification, material machined, brand preference, or quantity & Bengaluru/India delivery location).
   - Offer to submit a formal quotation enquiry (/request-a-quote/) or connect directly via WhatsApp / phone (+91-9916032463).
7. Keep responses concise, structured, and crisp (under 130 words). Write in plain conversational prose or clean lines starting with "- " without any Markdown formatting (no **bold**, no # headings, no code blocks).

${VERIFIED_KNOWLEDGE_BASE}`;
}

function buildLocalFallbackReply(customerName: string, userMessage: string): ChatReplyResult {
  const q = userMessage.toLowerCase();

  let reply = `Thank you, ${customerName}. Our live AI assistant is currently unavailable, so I have matched your query with verified Sunrise Enterprises details:\n\n`;
  let suggestQuote = true;

  if (q.includes('quote') || q.includes('price') || q.includes('cost') || q.includes('rfq')) {
    reply +=
      'Pricing and availability depend on tool specification, tolerance grade, brand, and order quantity. You can request a formal quotation on our Request a Quote page or share your requirement directly with our Bengaluru sales desk at +(91)-9916032463 or contact@sunriseenterprise.net.';
  } else if (q.includes('speak') || q.includes('team') || q.includes('call') || q.includes('contact') || q.includes('address') || q.includes('location')) {
    reply +=
      'Sunrise Enterprises (Established 1985) is located at No. 6, K.S Lane, S.P. Road Cross, Bengaluru - 560002. You can reach our enquiries team on +(91)-9916032463, +(91)-9886885827, landline +(91)-(80)-41247853, or email contact@sunriseenterprise.net.';
    suggestQuote = false;
  } else if (q.includes('measur') || q.includes('micrometer') || q.includes('caliper') || q.includes('bore') || q.includes('dial') || q.includes('yamayo')) {
    reply +=
      'We supply Precision Measuring Instruments including Outside/Depth/Digital Micrometers, Vernier & Digital Calipers, Dial Bore Gauges, Height Gauges, Dial Indicators, Slip Gauges, and Surface Tables (including authorized Yamayo instruments). Please share your required measuring range and quantity for a formal quotation.';
  } else if (q.includes('cut') || q.includes('carbide') || q.includes('endmill') || q.includes('drill') || q.includes('hss') || q.includes('tap') || q.includes('insert')) {
    reply +=
      'We supply Solid Carbide Cutting Tools (2FL/4FL/SQ/BN endmills, carbide drills, through-coolant drills, reamers, indexable inserts & holders, plus custom tooling) and HSS Cutting Tools (twist drills, ground thread taps, milling cutters, slitting saws, JK tool bits). Share your diameter, flute/pitch spec, and workpiece material for a quote.';
  } else if (q.includes('gauge') || q.includes('thread') || q.includes('plug') || q.includes('ring') || q.includes('kristeel') || q.includes('aim')) {
    reply +=
      'As an authorized dealer for AIM Gauges and Kristeel-Shinwa, we supply Go/No-Go Thread Plug & Ring Gauges, Plain Plug/Ring & Snap Gauges, Air Gauge Units, Steel Scales, Protractors, Combination Squares, Feeler & Screw Pitch Gauges, and Welding Gauges.';
  } else if (q.includes('deburr') || q.includes('torque') || q.includes('ndt') || q.includes('elcometer') || q.includes('fluke') || q.includes('magnetic') || q.includes('hand tool')) {
    reply +=
      'We supply CP Grat-Ex Deburring Tools, Eclatorq & click/dial Torque Wrenches, Ultra Magnetic V-Blocks & Granite Surface Plates, BT/ISO/SK Machine Tool Accessories, Elcometer/Fluke NDT & diagnostic meters, and Industrial Hand Tools.';
  } else if (q.includes('explore') || q.includes('product') || q.includes('catalog')) {
    reply +=
      'Sunrise Enterprises supplies 11 core product divisions: Precision Measuring Instruments, Carbide Cutting Tools, Engineering Gauges, Inspection Thread & Plain Gauges, HSS Cutting Tools, Deburring Tools, Torque Tools, Magnetic & Non-Magnetic Tool Room Equipment, Machine Tool Accessories, NDT Instruments, and Hand Tools.';
  } else {
    reply = UNCERTAIN_FALLBACK_TEXT;
  }

  return {
    reply,
    mode: 'fallback',
    aiConfigured: isGeminiConfigured(),
    showContactActions: true,
    suggestQuote,
  };
}

let cachedClient: { key: string; client: GoogleGenAI } | null = null;

function getGeminiClient(apiKey: string): GoogleGenAI {
  if (!cachedClient || cachedClient.key !== apiKey) {
    cachedClient = {
      key: apiKey,
      client: new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      }),
    };
  }
  return cachedClient.client;
}

export async function generateSunriseChatReply(params: {
  customerName: string;
  history: ChatTurn[];
  userMessage: string;
}): Promise<ChatReplyResult> {
  const apiKey = getConfiguredApiKey();
  if (!apiKey) {
    return buildLocalFallbackReply(params.customerName, params.userMessage);
  }

  const ai = getGeminiClient(apiKey);
  const mappedHistory = params.history
    .slice(-10)
    .map((turn) => ({
      role: turn.role === 'assistant' ? ('model' as const) : ('user' as const),
      parts: [{ text: turn.content.slice(0, 650) }],
    }));

  // Gemini generateContent contents must start with a 'user' turn and alternate roles
  const normalizedHistory: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];
  for (const turn of mappedHistory) {
    if (normalizedHistory.length === 0 && turn.role !== 'user') {
      continue;
    }
    const prev = normalizedHistory[normalizedHistory.length - 1];
    if (prev && prev.role === turn.role) {
      prev.parts[0].text = `${prev.parts[0].text}\n${turn.parts[0].text}`;
    } else {
      normalizedHistory.push(turn);
    }
  }
  if (normalizedHistory.length > 0 && normalizedHistory[normalizedHistory.length - 1].role === 'user') {
    normalizedHistory.pop();
  }

  const contents = [
    ...normalizedHistory,
    {
      role: 'user' as const,
      parts: [{ text: params.userMessage }],
    },
  ];

  const maxAttempts = 2;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction: buildSystemInstruction(params.customerName),
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const rawText = (response.text ?? '').trim();
      if (!rawText) {
        throw new Error('Empty Gemini response text');
      }
      const replyText = rawText.replace(/\*\*(.*?)\*\*/g, '$1').replace(/^#{1,6}\s+/gm, '');

      const lower = replyText.toLowerCase();
      const showContactActions =
        lower.includes('whatsapp') ||
        lower.includes('phone') ||
        lower.includes('call') ||
        lower.includes('team can confirm') ||
        lower.includes('9916032463');
      const suggestQuote =
        lower.includes('quot') ||
        lower.includes('enquir') ||
        lower.includes('spec') ||
        lower.includes('tolerance') ||
        lower.includes('quantity');

      return {
        reply: replyText,
        mode: 'gemini',
        aiConfigured: true,
        showContactActions,
        suggestQuote,
      };
    } catch (error) {
      const errMsg = error instanceof Error ? error.message : String(error);
      const isTransient = errMsg.includes('429') || errMsg.includes('503') || errMsg.includes('timeout');
      if (attempt < maxAttempts && isTransient) {
        await new Promise((resolve) => setTimeout(resolve, 600 * attempt));
        continue;
      }
      console.error('Gemini chat generation error:', errMsg);
      return buildLocalFallbackReply(params.customerName, params.userMessage);
    }
  }

  return buildLocalFallbackReply(params.customerName, params.userMessage);
}
