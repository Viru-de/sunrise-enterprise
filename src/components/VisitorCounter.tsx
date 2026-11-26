import { useEffect, useState } from 'react';
import { BarChart3 } from 'lucide-react';

const SESSION_ID_KEY = 'se_visitor_session_id';
const SESSION_RECORDED_KEY = 'se_visitor_recorded';

let inFlightPromise: Promise<number | null> | null = null;

function getOrCreateSessionId(): string {
  try {
    const existing = window.sessionStorage.getItem(SESSION_ID_KEY);
    if (existing && /^[a-zA-Z0-9_-]{8,64}$/.test(existing)) {
      return existing;
    }
    const generated =
      typeof window.crypto?.randomUUID === 'function'
        ? window.crypto.randomUUID().replace(/[^a-zA-Z0-9_-]/g, '')
        : `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 12)}`;
    window.sessionStorage.setItem(SESSION_ID_KEY, generated);
    return generated;
  } catch {
    return `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
  }
}

async function fetchOrRecordVisitorCount(): Promise<number | null> {
  if (inFlightPromise) {
    return inFlightPromise;
  }

  inFlightPromise = (async () => {
    try {
      let alreadyRecorded = false;
      try {
        alreadyRecorded = window.sessionStorage.getItem(SESSION_RECORDED_KEY) === '1';
      } catch {
        alreadyRecorded = false;
      }

      if (alreadyRecorded) {
        const res = await fetch('/api/visitor-count', { method: 'GET' });
        if (!res.ok) return null;
        const data = (await res.json()) as { ok?: boolean; count?: unknown };
        return data.ok && typeof data.count === 'number' ? data.count : null;
      }

      const sessionId = getOrCreateSessionId();
      const res = await fetch('/api/visitor-count', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId }),
      });

      if (!res.ok) return null;
      const data = (await res.json()) as { ok?: boolean; count?: unknown };
      if (data.ok && typeof data.count === 'number') {
        try {
          window.sessionStorage.setItem(SESSION_RECORDED_KEY, '1');
        } catch {
          // ignore storage errors
        }
        return data.count;
      }
      return null;
    } catch {
      return null;
    } finally {
      inFlightPromise = null;
    }
  })();

  return inFlightPromise;
}

export function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchOrRecordVisitorCount().then((value) => {
      if (!active) return;
      setCount(value);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div
        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-[#163A63] bg-[#0D2542] text-xs text-slate-300"
        aria-label="Website visitor count loading"
      >
        <BarChart3 className="w-3.5 h-3.5 text-[#F48221] shrink-0" aria-hidden="true" />
        <span>Website Visitors: ...</span>
      </div>
    );
  }

  if (count === null) {
    return (
      <div
        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-[#163A63] bg-[#0D2542] text-xs text-slate-300"
        aria-label="Website visitor count unavailable"
      >
        <BarChart3 className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
        <span>Website Visitors: —</span>
      </div>
    );
  }

  return (
    <div
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-[#163A63] bg-[#0D2542] text-xs text-slate-200"
      aria-label={`Website Visitors: ${count.toLocaleString('en-IN')}`}
    >
      <BarChart3 className="w-3.5 h-3.5 text-[#F48221] shrink-0" aria-hidden="true" />
      <span>
        Website Visitors:{' '}
        <strong className="font-semibold text-white tabular-nums">{count.toLocaleString('en-IN')}</strong>
      </span>
    </div>
  );
}
