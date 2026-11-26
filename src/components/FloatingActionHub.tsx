import { useState } from 'react';
import { MessageSquare, Phone } from 'lucide-react';
import { COMPANY_INFO, getWhatsAppEnquiryUrl } from '../data/company';
import { ChatbotWidget, type ChatLeadSession, type ChatUiMessage } from './ChatbotWidget';

function OfficialWhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" className="w-6 h-6 fill-current" aria-hidden="true">
      <path d="M16.002 3.2C8.943 3.2 3.2 8.943 3.2 16.002c0 2.256.588 4.458 1.706 6.398L3.092 28.8l6.558-1.72a12.74 12.74 0 0 0 6.352 1.684h.005c7.057 0 12.797-5.742 12.797-12.801 0-3.42-1.331-6.634-3.75-9.054A12.715 12.715 0 0 0 16.002 3.2Zm7.466 18.21c-.315.887-1.825 1.694-2.536 1.797-.646.096-1.464.136-2.362-.15-.544-.174-1.242-.403-2.137-.79-3.761-1.624-6.218-5.409-6.405-5.657-.188-.248-1.53-2.036-1.53-3.884 0-1.849.969-2.757 1.312-3.133.344-.376.751-.47 1.001-.47.25 0 .5.002.719.013.231.012.54-.088.844.644.313.752 1.063 2.598 1.157 2.786.094.188.156.407.031.657-.125.25-.188.407-.375.626-.188.219-.395.489-.563.657-.188.188-.383.392-.165.768.219.376.973 1.606 2.09 2.601 1.436 1.281 2.647 1.678 3.022 1.866.375.188.594.157.813-.094.219-.25.938-1.095 1.188-1.47.25-.376.5-.313.844-.188.344.125 2.188 1.032 2.563 1.22.375.188.625.282.719.438.094.157.094.908-.22 1.795Z" />
    </svg>
  );
}

export function FloatingActionHub() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [session, setSession] = useState<ChatLeadSession | null>(null);
  const [messages, setMessages] = useState<ChatUiMessage[]>([]);

  const primaryPhone = COMPANY_INFO.phones[0];
  const whatsappHref = getWhatsAppEnquiryUrl();

  function handleRegistered(newSession: ChatLeadSession, initialMessages: ChatUiMessage[]) {
    setSession(newSession);
    setMessages(initialMessages);
  }

  function handleAppendMessages(newMessages: ChatUiMessage[]) {
    setMessages((prev) => [...prev, ...newMessages]);
  }

  function handleCloseChat() {
    setIsChatOpen(false);
  }

  return (
    <>
      {!isChatOpen && (
        <div
          aria-label="Quick contact and AI enquiry actions"
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3 pb-[env(safe-area-inset-bottom)]"
        >
          {/* 1. Floating Call Now Button */}
          <a
            href={primaryPhone.href}
            aria-label="Call Sunrise Enterprises"
            title="Call Sunrise Enterprises"
            className="group relative flex items-center justify-center w-12 h-12 rounded-full bg-[#0065B3] hover:bg-[#004E8C] text-white border border-white/20 shadow-[0_8px_20px_rgba(0,101,179,0.34)] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0065B3]"
          >
            <Phone className="w-5 h-5" aria-hidden="true" />
            <span className="hidden md:block pointer-events-none absolute right-14 px-2.5 py-1 rounded-md bg-[#07192E] text-white text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150 shadow-md">
              Call Sunrise Enterprises
            </span>
          </a>

          {/* 2. Floating WhatsApp Enquiry Button */}
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp with Sunrise Enterprises"
            title="Chat on WhatsApp"
            className="group relative flex items-center justify-center w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white border border-white/20 shadow-[0_8px_20px_rgba(37,211,102,0.32)] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
          >
            <OfficialWhatsAppIcon />
            <span className="hidden md:block pointer-events-none absolute right-14 px-2.5 py-1 rounded-md bg-[#07192E] text-white text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150 shadow-md">
              WhatsApp Enquiry
            </span>
          </a>

          {/* 3. Primary AI Chatbot Launcher (Highest Visual Priority) */}
          <button
            type="button"
            onClick={() => setIsChatOpen(true)}
            aria-label="Open Sunrise Enterprises AI Assistant"
            className="group relative inline-flex items-center justify-center gap-2.5 h-14 w-14 sm:w-auto sm:px-5 rounded-full bg-[#07192E] hover:bg-[#0D2542] text-white border-2 border-[#F48221] shadow-[0_12px_28px_rgba(7,25,46,0.38)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F48221]"
          >
            <MessageSquare className="w-5 h-5 text-[#F48221] shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
              {session ? 'Resume Chat' : 'Ask Sunrise AI'}
            </span>
          </button>
        </div>
      )}

      <ChatbotWidget
        isOpen={isChatOpen}
        session={session}
        messages={messages}
        onRegistered={handleRegistered}
        onAppendMessages={handleAppendMessages}
        onMinimize={() => setIsChatOpen(false)}
        onClose={handleCloseChat}
      />
    </>
  );
}
