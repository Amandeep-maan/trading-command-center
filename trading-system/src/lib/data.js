// ═══════════════════════════════════════════════════════════
// MASTER DATA — 5 Companies, Sources, Schedule, Scoring
// ═══════════════════════════════════════════════════════════

export const COMPANIES = [
  {
    symbol: "NVDA", name: "NVIDIA Corporation", cik: "0001045810",
    sector: "AI Chips / Semiconductors",
    why: "Controls 80%+ of AI training GPU market. CUDA ecosystem creates massive switching costs.",
    metrics: { pe: "38.5", mcap: "$2.75T" },
  },
  {
    symbol: "AAPL", name: "Apple Inc.", cik: "0000320193",
    sector: "Consumer Tech / Hardware",
    why: "$100B+ annual free cash flow. Services revenue growing 15%+ YoY. Ultimate defensive tech.",
    metrics: { pe: "31.2", mcap: "$3.0T" },
  },
  {
    symbol: "MSFT", name: "Microsoft Corporation", cik: "0000789019",
    sector: "Cloud / AI / Enterprise",
    why: "$13B OpenAI investment. Azure growing 30%+. Copilot across 800M+ Office users.",
    metrics: { pe: "33.8", mcap: "$2.9T" },
  },
  {
    symbol: "AMZN", name: "Amazon.com Inc.", cik: "0001018724",
    sector: "E-commerce / Cloud (AWS)",
    why: "AWS = world's largest cloud. Advertising business growing 25%+ YoY.",
    metrics: { pe: "35.1", mcap: "$1.95T" },
  },
  {
    symbol: "GOOGL", name: "Alphabet Inc.", cik: "0001652044",
    sector: "Search / AI / Cloud / Ads",
    why: "90% global search share. Cheapest mega-cap on PE. Gemini AI competing with ChatGPT.",
    metrics: { pe: "20.5", mcap: "$1.95T" },
  },
];

export const TRUSTED_SOURCES = {
  level1: [
    { name: "SEC EDGAR", url: "https://data.sec.gov", what: "All company filings — 10-K, 10-Q, 8-K, Form 4 insider trades", automated: true },
    { name: "Federal Reserve", url: "https://www.federalreserve.gov", what: "Interest rate decisions, FOMC minutes, economic projections", automated: false },
    { name: "US BLS", url: "https://www.bls.gov", what: "Jobs report, CPI inflation, employment data", automated: false },
    { name: "US BEA", url: "https://www.bea.gov", what: "Official GDP, consumer spending", automated: false },
  ],
  level4: [
    { name: "Reuters", url: "https://www.reuters.com", what: "Breaking financial news", automated: false },
    { name: "Bloomberg", url: "https://www.bloomberg.com", what: "Financial data and analysis", automated: false },
  ],
  level5: [
    { name: "Yahoo Finance", url: "https://finance.yahoo.com", what: "Free prices, charts, options — verify fundamentals", automated: true },
    { name: "Alpha Vantage", url: "https://www.alphavantage.co", what: "Free API for technicals and historical data", automated: true },
  ],
};

export const SCORING_WEIGHTS = {
  fundamental: 0.30,
  technical: 0.20,
  sentiment: 0.15,
  insider: 0.15,
  macro: 0.20,
};

export const SCHEDULE = [
  { time: "4:00 PM", phase: "Pre-market prep", duration: "45 min", color: "#f59e0b",
    tasks: ["Check Reuters + Bloomberg top headlines for your 5 stocks", "Check US futures (S&P 500, Nasdaq) on Yahoo Finance", "Check USD/INR on RBI website", "Review overnight earnings if any"],
    aiPrompt: "Summarize today's pre-market setup for NVDA, AAPL, MSFT, AMZN, GOOGL. Global cues, overnight news, likely market mood at open." },
  { time: "5:00 PM", phase: "Deep research hour", duration: "60 min", color: "#8b5cf6",
    tasks: ["Check SEC EDGAR for new filings (auto-checked by system)", "Check Federal Reserve for any new statements", "Check economic calendar — CPI, jobs, GDP today?", "Feed new data into AI for re-scoring"],
    aiPrompt: "Analyze any new SEC filings, Fed statements, or economic data. How does this change outlook on each of my 5 companies? Re-score each dimension." },
  { time: "6:30 PM", phase: "Technical analysis", duration: "30 min", color: "#06b6d4",
    tasks: ["Check daily charts — 20/50/200 day moving averages", "Check RSI, MACD for each stock", "Check options chain — put/call ratio", "Set entry/exit/stop-loss levels BEFORE market opens"],
    aiPrompt: "Run technical analysis on all 5 stocks. Support/resistance levels? RSI, MACD, volume patterns? Give specific price levels to watch." },
  { time: "7:00 PM", phase: "Market opens", duration: "90 min", color: "#ef4444",
    tasks: ["FIRST 15 MIN: Watch only, don't trade", "Note opening gaps from yesterday's close", "Watch volume — high volume confirms direction", "Execute only if pre-set levels + signals confirm"],
    aiPrompt: "Market opened. Analyze first 30 minutes for my 5 stocks. Any gaps? Volume confirmation? Does opening match our thesis?" },
  { time: "8:30 PM", phase: "Mid-session check", duration: "15 min", color: "#f97316",
    tasks: ["Quick check — stocks following pattern?", "Any breaking news?", "Adjust trailing stop-losses if in profit"],
    aiPrompt: "Quick mid-session update. Breaking news? Anything changed from pre-market? Should I adjust positions?" },
  { time: "10:00 PM", phase: "Power hour prep", duration: "15 min", color: "#ec4899",
    tasks: ["Prepare for last hour (12:30-1:30 AM IST)", "Decide: hold overnight or close positions?", "Set limit orders for power hour execution"],
    aiPrompt: "Power hour approaching. Based on today's action, hold overnight or close? What's the overnight risk?" },
  { time: "1:30 AM", phase: "Close + review", duration: "30 min", color: "#22c55e",
    tasks: ["Record closing prices and P&L", "Write trading journal entry", "AI generates end-of-day report", "Check tomorrow's events for your 5 stocks"],
    aiPrompt: "Generate daily report. What happened to each stock and why? Outlook for tomorrow? Events to prepare for?" },
];

export const RISK_RULES = [
  "Never more than 20% of capital in any single stock",
  "Stop-loss at 8-10% below entry — always, immediately",
  "Insider selling detected → reduce position 50%",
  "2+ dimensions below 50 → exit completely",
  "Never use more than 50% of capital at once",
  "Never average down on a losing position",
  "Max 2% of total capital risk per trade",
];
