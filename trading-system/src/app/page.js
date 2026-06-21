'use client';
import { useState, useEffect, useCallback, useRef } from 'react';

// ═══════════════════════════════════════════════════════════
// INLINE DATA (same as lib/data.js for client-side use)
// ═══════════════════════════════════════════════════════════
const COMPANIES = [
  { symbol: "NVDA", name: "NVIDIA", sector: "AI Chips", cik: "0001045810" },
  { symbol: "AAPL", name: "Apple", sector: "Consumer Tech", cik: "0000320193" },
  { symbol: "MSFT", name: "Microsoft", sector: "Cloud/AI", cik: "0000789019" },
  { symbol: "AMZN", name: "Amazon", sector: "Cloud/E-com", cik: "0001018724" },
  { symbol: "GOOGL", name: "Alphabet", sector: "Search/AI", cik: "0001652044" },
];

const SCHEDULE = [
  { time: "4:00 PM", phase: "Pre-market prep", dur: "45m", color: "#f59e0b", prompt: "Summarize today's pre-market setup for NVDA, AAPL, MSFT, AMZN, GOOGL. Global cues, overnight news, likely market mood?" },
  { time: "5:00 PM", phase: "Deep research", dur: "60m", color: "#8b5cf6", prompt: "Analyze any new SEC filings or economic data released today. How does this affect my 5 stocks?" },
  { time: "6:30 PM", phase: "Technical analysis", dur: "30m", color: "#06b6d4", prompt: "Technical analysis on all 5 stocks. Support/resistance, RSI, MACD, volume. Specific price levels to watch." },
  { time: "7:00 PM", phase: "Market opens", dur: "90m", color: "#ef4444", prompt: "Market opened. Analyze opening for my 5 stocks. Gaps? Volume? Does it match our thesis?" },
  { time: "8:30 PM", phase: "Mid-session", dur: "15m", color: "#f97316", prompt: "Mid-session check. Breaking news? Should I adjust any positions?" },
  { time: "10:00 PM", phase: "Power hour prep", dur: "15m", color: "#ec4899", prompt: "Power hour coming. Hold overnight or close? What's the overnight risk?" },
  { time: "1:30 AM", phase: "Close + review", dur: "30m", color: "#22c55e", prompt: "Generate daily report. What happened to each stock? Outlook for tomorrow?" },
];

const RISK_RULES = [
  "Max 20% of capital in any single stock",
  "Stop-loss at 8-10% below entry — always",
  "Insider selling → reduce position 50%",
  "2+ dimensions below 50 → exit completely",
  "Never use more than 50% capital at once",
  "Never average down on a losing position",
  "Max 2% total capital risk per trade",
];

// ═══════════════════════════════════════════════════════════
// LOGIN SCREEN
// ═══════════════════════════════════════════════════════════
function LoginScreen({ onLogin }) {
  const [pw, setPw] = useState('');
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true); setErr('');
    try {
      const res = await fetch('/api/auth', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: pw }),
      });
      const data = await res.json();
      if (data.success) {
        localStorage.setItem('auth_token', data.token);
        onLogin();
      } else { setErr('Wrong password'); }
    } catch { setErr('Connection error'); }
    setLoading(false);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0a0e17' }}>
      <div style={{ width: 360, padding: 32, background: '#0f1420', borderRadius: 16, border: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{ fontSize: 10, letterSpacing: 3, color: 'rgba(99,204,255,0.5)', fontWeight: 700, marginBottom: 8 }}>PRIVATE ACCESS</div>
          <h1 style={{ fontSize: 22, fontWeight: 800, background: 'linear-gradient(135deg, #63ccff, #a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Trading Command Center</h1>
        </div>
        <input type="password" value={pw} onChange={e => setPw(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleLogin()}
          placeholder="Enter password"
          style={{ width: '100%', padding: '12px 16px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, color: '#fff', fontSize: 14, outline: 'none', marginBottom: 12 }} />
        {err && <div style={{ color: '#ef4444', fontSize: 12, marginBottom: 8 }}>{err}</div>}
        <button onClick={handleLogin} disabled={loading}
          style={{ width: '100%', padding: '12px', background: 'rgba(99,204,255,0.15)', border: '1px solid rgba(99,204,255,0.3)', borderRadius: 8, color: '#63ccff', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>
          {loading ? 'Checking...' : 'Enter'}
        </button>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// STOCK CARD — shows live price + SEC filings
// ═══════════════════════════════════════════════════════════
function StockCard({ company, onAsk }) {
  const [price, setPrice] = useState(null);
  const [filings, setFilings] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    Promise.all([
      fetch(`/api/price?symbol=${company.symbol}`).then(r => r.json()).catch(() => null),
      fetch(`/api/sec?symbol=${company.symbol}`).then(r => r.json()).catch(() => null),
    ]).then(([p, f]) => {
      setPrice(p); setFilings(f); setLoading(false);
    });
  }, [company.symbol]);

  if (loading) return (
    <div style={{ padding: 20, background: '#0f1420', borderRadius: 12, border: '1px solid rgba(255,255,255,0.06)', textAlign: 'center' }}>
      <div style={{ color: '#5a6478', fontSize: 13 }}>Loading {company.symbol}...</div>
    </div>
  );

  const p = price || {};
  const changeColor = parseFloat(p.changePercent) >= 0 ? '#22c55e' : '#ef4444';

  return (
    <div style={{ padding: 20, background: '#0f1420', borderRadius: 12, border: '1px solid rgba(255,255,255,0.06)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
        <div>
          <div style={{ fontSize: 18, fontWeight: 800 }}>{company.symbol}</div>
          <div style={{ fontSize: 12, color: '#5a6478' }}>{company.name} · {company.sector}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 22, fontWeight: 800, fontFamily: 'monospace' }}>
            {p.price ? `$${parseFloat(p.price).toFixed(2)}` : 'N/A'}
          </div>
          {p.changePercent && (
            <div style={{ fontSize: 13, color: changeColor, fontFamily: 'monospace', fontWeight: 600 }}>
              {parseFloat(p.changePercent) >= 0 ? '+' : ''}{p.changePercent}%
            </div>
          )}
        </div>
      </div>

      {/* Technicals */}
      {p.technicals && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: 12 }}>
          {[
            { label: 'RSI', value: p.technicals.rsi, warn: p.technicals.rsi > 70 || p.technicals.rsi < 30 },
            { label: 'SMA20', value: p.technicals.sma20 ? `$${p.technicals.sma20}` : '—', ok: p.technicals.aboveSma20 },
            { label: 'Volume', value: p.technicals.volumeVsAvg ? `${p.technicals.volumeVsAvg}%` : '—' },
          ].map(t => (
            <div key={t.label} style={{ padding: '8px 10px', background: 'rgba(255,255,255,0.02)', borderRadius: 6, textAlign: 'center' }}>
              <div style={{ fontSize: 10, color: '#5a6478', letterSpacing: 1 }}>{t.label}</div>
              <div style={{ fontSize: 14, fontWeight: 700, fontFamily: 'monospace', color: t.warn ? '#ef4444' : t.ok === false ? '#f59e0b' : '#e8eaf0' }}>{t.value ?? '—'}</div>
            </div>
          ))}
        </div>
      )}

      {/* Recent SEC Filings */}
      {filings?.insiderFilings?.length > 0 && (
        <div style={{ marginBottom: 12 }}>
          <div style={{ fontSize: 10, color: '#ef4444', fontWeight: 700, letterSpacing: 1, marginBottom: 6 }}>INSIDER TRADES (Form 4)</div>
          {filings.insiderFilings.slice(0, 3).map((f, i) => (
            <div key={i} style={{ fontSize: 11, color: '#8892a4', marginBottom: 2 }}>
              {f.date} — <a href={f.url} target="_blank" rel="noopener" style={{ color: '#63ccff', textDecoration: 'none' }}>{f.description || 'Form 4'}</a>
            </div>
          ))}
        </div>
      )}

      {filings?.filings?.length > 0 && (
        <div style={{ marginBottom: 12 }}>
          <div style={{ fontSize: 10, color: '#63ccff', fontWeight: 700, letterSpacing: 1, marginBottom: 6 }}>RECENT FILINGS</div>
          {filings.filings.filter(f => f.form !== '4').slice(0, 4).map((f, i) => (
            <div key={i} style={{ fontSize: 11, color: '#8892a4', marginBottom: 2 }}>
              <span style={{ color: '#a78bfa', fontWeight: 600 }}>{f.form}</span> {f.date} — <a href={f.url} target="_blank" rel="noopener" style={{ color: '#63ccff', textDecoration: 'none' }}>{f.description || 'View'}</a>
            </div>
          ))}
        </div>
      )}

      <button onClick={() => onAsk(`Analyze ${company.symbol} right now. Current price is $${p.price}. RSI is ${p.technicals?.rsi}. Is it above or below key moving averages? What should I do?`)}
        style={{ width: '100%', padding: '8px', background: 'rgba(99,204,255,0.08)', border: '1px solid rgba(99,204,255,0.15)', borderRadius: 6, color: '#63ccff', fontSize: 12, cursor: 'pointer' }}>
        Ask AI about {company.symbol}
      </button>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// AI CHAT PANEL
// ═══════════════════════════════════════════════════════════
function AIChatPanel({ initialMessage }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEnd = useRef(null);
  const triggered = useRef(false);

  const sendMessage = useCallback(async (text) => {
    if (!text.trim() || loading) return;
    const userMsg = { role: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: messages,
        }),
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'ai', text: data.response || data.error || 'Error' }]);
    } catch {
      setMessages(prev => [...prev, { role: 'ai', text: 'Connection error. Check your Gemini API key in .env.local' }]);
    }
    setLoading(false);
  }, [messages, loading]);

  useEffect(() => { chatEnd.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);
  useEffect(() => {
    if (initialMessage && !triggered.current) {
      triggered.current = true;
      sendMessage(initialMessage);
    }
  }, [initialMessage, sendMessage]);

  return (
    <div style={{ background: '#0f1420', borderRadius: 12, border: '1px solid rgba(255,255,255,0.06)', overflow: 'hidden' }}>
      <div style={{ padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e' }} />
        <span style={{ fontSize: 12, fontWeight: 700, color: '#63ccff', letterSpacing: 1 }}>AI ANALYST</span>
        <span style={{ fontSize: 11, color: '#5a6478', marginLeft: 'auto' }}>Powered by Gemini</span>
      </div>

      <div style={{ maxHeight: 500, overflowY: 'auto', padding: 16 }}>
        {messages.length === 0 && (
          <div style={{ textAlign: 'center', padding: 40 }}>
            <div style={{ fontSize: 13, color: '#5a6478', marginBottom: 16 }}>Ask me anything about your 5 stocks. I analyze using your trusted source hierarchy.</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
              {[
                "Pre-market setup for today?",
                "Should I buy NVDA at current price?",
                "What's the biggest risk this week?",
                "Compare MSFT vs GOOGL right now",
                "Generate my daily report",
              ].map(q => (
                <button key={q} onClick={() => sendMessage(q)}
                  style={{ padding: '6px 12px', background: 'rgba(99,204,255,0.06)', border: '1px solid rgba(99,204,255,0.12)', borderRadius: 6, color: '#8892a4', fontSize: 11, cursor: 'pointer' }}>
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} style={{ marginBottom: 14, display: 'flex', flexDirection: 'column', alignItems: m.role === 'user' ? 'flex-end' : 'flex-start' }}>
            <div style={{
              maxWidth: '88%', padding: '10px 14px',
              borderRadius: m.role === 'user' ? '12px 12px 2px 12px' : '12px 12px 12px 2px',
              background: m.role === 'user' ? 'rgba(99,204,255,0.1)' : 'rgba(255,255,255,0.03)',
              border: `1px solid ${m.role === 'user' ? 'rgba(99,204,255,0.2)' : 'rgba(255,255,255,0.05)'}`,
              color: '#d0d4dc', fontSize: 13, lineHeight: 1.65, whiteSpace: 'pre-wrap',
            }}>{m.text}</div>
          </div>
        ))}
        {loading && <div style={{ padding: 8, color: '#63ccff', fontSize: 12 }}>Analyzing...</div>}
        <div ref={chatEnd} />
      </div>

      <div style={{ padding: '10px 16px', borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', gap: 8 }}>
        <input value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && sendMessage(input)}
          placeholder="Ask about NVDA, AAPL, MSFT, AMZN, GOOGL..."
          style={{ flex: 1, padding: '10px 14px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 8, color: '#fff', fontSize: 13, outline: 'none' }} />
        <button onClick={() => sendMessage(input)} disabled={loading}
          style={{ padding: '10px 18px', background: 'rgba(99,204,255,0.12)', border: '1px solid rgba(99,204,255,0.2)', borderRadius: 8, color: '#63ccff', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
          {loading ? '...' : 'Ask'}
        </button>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// MAIN DASHBOARD
// ═══════════════════════════════════════════════════════════
function Dashboard() {
  const [tab, setTab] = useState('dashboard');
  const [aiMsg, setAiMsg] = useState('');

  const now = new Date();
  const istHour = (now.getUTCHours() + 5) % 24 + (now.getUTCMinutes() + 30 >= 60 ? 1 : 0);

  const tabs = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'schedule', label: 'Daily Schedule' },
    { id: 'sources', label: 'Sources' },
    { id: 'rules', label: 'Risk Rules' },
    { id: 'ai', label: 'AI Analyst' },
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#0a0e17', color: '#e8eaf0' }}>
      {/* Header */}
      <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.04)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 9, letterSpacing: 3, color: 'rgba(99,204,255,0.4)', fontWeight: 700 }}>PRIVATE</div>
          <h1 style={{ fontSize: 18, fontWeight: 800, background: 'linear-gradient(135deg, #63ccff, #a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Trading Command Center</h1>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 11, color: '#5a6478', fontFamily: 'monospace' }}>IST {istHour}:{String(now.getUTCMinutes() + 30).padStart(2, '0').slice(-2)}</div>
          <div style={{ fontSize: 10, color: istHour >= 19 || istHour < 2 ? '#22c55e' : '#5a6478' }}>
            {istHour >= 19 || istHour < 2 ? '● MARKET OPEN' : '○ Market closed'}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 2, padding: '0 20px', borderBottom: '1px solid rgba(255,255,255,0.04)', overflowX: 'auto' }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            style={{ padding: '10px 16px', background: 'none', border: 'none', borderBottom: tab === t.id ? '2px solid #63ccff' : '2px solid transparent', color: tab === t.id ? '#fff' : '#5a6478', fontSize: 13, fontWeight: tab === t.id ? 700 : 400, cursor: 'pointer', whiteSpace: 'nowrap' }}>
            {t.label}
          </button>
        ))}
        <button onClick={() => { localStorage.removeItem('auth_token'); window.location.reload(); }}
          style={{ marginLeft: 'auto', padding: '10px 16px', background: 'none', border: 'none', color: '#ef4444', fontSize: 12, cursor: 'pointer' }}>
          Logout
        </button>
      </div>

      {/* Content */}
      <div style={{ padding: 20 }}>

        {/* ── DASHBOARD ── */}
        {tab === 'dashboard' && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
              {COMPANIES.map(c => (
                <StockCard key={c.symbol} company={c} onAsk={(msg) => { setAiMsg(msg); setTab('ai'); }} />
              ))}
            </div>
          </div>
        )}

        {/* ── SCHEDULE ── */}
        {tab === 'schedule' && (
          <div>
            <div style={{ fontSize: 13, color: '#8892a4', marginBottom: 16 }}>
              US market: 7:00 PM – 1:30 AM IST (DST) · Follow each phase in order
            </div>
            {SCHEDULE.map((s, i) => (
              <div key={i} style={{ marginBottom: 10, padding: 16, background: '#0f1420', borderRadius: 10, border: '1px solid rgba(255,255,255,0.06)', borderLeft: `3px solid ${s.color}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <div>
                    <span style={{ color: s.color, fontFamily: 'monospace', fontWeight: 700, fontSize: 13 }}>{s.time} IST</span>
                    <span style={{ color: '#e8eaf0', fontWeight: 600, fontSize: 14, marginLeft: 10 }}>{s.phase}</span>
                  </div>
                  <span style={{ color: '#5a6478', fontSize: 11, fontFamily: 'monospace' }}>{s.dur}</span>
                </div>
                <button onClick={() => { setAiMsg(s.prompt); setTab('ai'); }}
                  style={{ padding: '6px 14px', background: 'rgba(99,204,255,0.06)', border: '1px solid rgba(99,204,255,0.12)', borderRadius: 6, color: '#63ccff', fontSize: 11, cursor: 'pointer' }}>
                  Run AI analysis for this phase →
                </button>
              </div>
            ))}
          </div>
        )}

        {/* ── SOURCES ── */}
        {tab === 'sources' && (
          <div>
            {[
              { level: 'Level 1 — Highest trust (act on it)', color: '#22c55e', items: [
                'SEC EDGAR (data.sec.gov) — Free, no key — all filings, insider trades ✓ AUTO',
                'Federal Reserve (federalreserve.gov) — Rate decisions, FOMC minutes',
                'US BLS (bls.gov) — Jobs report, CPI inflation',
                'US BEA (bea.gov) — GDP, consumer spending',
              ]},
              { level: 'Level 4 — Trusted news', color: '#f59e0b', items: [
                'Reuters (reuters.com) — Fastest breaking news',
                'Bloomberg (bloomberg.com) — Financial data gold standard',
                'WSJ (wsj.com) — Deep US corporate reporting',
              ]},
              { level: 'Level 5 — Verify first', color: '#ef4444', items: [
                'Yahoo Finance — Prices/charts OK, verify fundamentals ✓ AUTO',
                'Reddit / Twitter / YouTube — EXTREME CAUTION, pump-and-dump risk',
              ]},
            ].map(l => (
              <div key={l.level} style={{ marginBottom: 16, padding: 16, background: '#0f1420', borderRadius: 10, borderLeft: `3px solid ${l.color}` }}>
                <div style={{ color: l.color, fontSize: 13, fontWeight: 700, marginBottom: 10 }}>{l.level}</div>
                {l.items.map((item, i) => (
                  <div key={i} style={{ fontSize: 13, color: '#8892a4', marginBottom: 6, lineHeight: 1.6 }}>{item}</div>
                ))}
              </div>
            ))}
            <div style={{ padding: 14, background: 'rgba(239,68,68,0.06)', borderRadius: 8, border: '1px solid rgba(239,68,68,0.15)' }}>
              <div style={{ fontSize: 12, color: '#ef4444', fontWeight: 600, marginBottom: 4 }}>Your validation rules</div>
              <div style={{ fontSize: 12, color: '#8892a4', lineHeight: 1.6 }}>
                Cross-verify with official source before acting. Check dates. Ignore opinions/predictions. Breaking news is incomplete — wait for confirmation.
              </div>
            </div>
          </div>
        )}

        {/* ── RISK RULES ── */}
        {tab === 'rules' && (
          <div>
            <div style={{ fontSize: 14, color: '#ef4444', fontWeight: 700, marginBottom: 16 }}>Non-negotiable risk management rules</div>
            {RISK_RULES.map((r, i) => (
              <div key={i} style={{ display: 'flex', gap: 12, marginBottom: 10, padding: 14, background: '#0f1420', borderRadius: 8, border: '1px solid rgba(255,255,255,0.04)' }}>
                <div style={{ minWidth: 28, height: 28, borderRadius: '50%', background: 'rgba(239,68,68,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ef4444', fontSize: 13, fontWeight: 700 }}>{i + 1}</div>
                <div style={{ fontSize: 14, color: '#d0d4dc', lineHeight: 1.6, paddingTop: 3 }}>{r}</div>
              </div>
            ))}
          </div>
        )}

        {/* ── AI ANALYST ── */}
        {tab === 'ai' && <AIChatPanel initialMessage={aiMsg} />}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// APP — handles auth state
// ═══════════════════════════════════════════════════════════
export default function Home() {
  const [authed, setAuthed] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    setAuthed(!!token);
    setChecking(false);
  }, []);

  if (checking) return <div style={{ minHeight: '100vh', background: '#0a0e17' }} />;
  if (!authed) return <LoginScreen onLogin={() => setAuthed(true)} />;
  return <Dashboard />;
}
