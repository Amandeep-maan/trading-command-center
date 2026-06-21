# 📊 Trading Command Center - Project Information

## Project Overview

**Trading Command Center** is a private, AI-powered trading dashboard that combines real-time market data with intelligent analysis. Built with Next.js and powered by Google Gemini AI, it provides a structured approach to tracking and analyzing five major tech stocks.

---

## 🎯 Core Features

### 1. **Real-Time Dashboard**
- Live stock prices from Yahoo Finance
- 52-week highs/lows
- Trading volume
- Market sector information
- Responsive design (desktop & mobile)

### 2. **SEC Filing Tracker**
- Automated tracking of company filings
- 10-K (Annual Reports)
- 10-Q (Quarterly Reports)
- 8-K (Current Reports)
- DEF 14A (Proxy Statements)

### 3. **AI Analyst**
- Powered by Google Gemini Pro
- Real-time market insights
- Company analysis
- Trading recommendations
- Custom Q&A on any stock

### 4. **Structured Daily Schedule**
IST Timezone (Indian Standard Time)
- **4:00 PM** - Pre-market prep (45 min)
- **5:00 PM** - Deep research hour (60 min)
- **6:30 PM** - Technical analysis (30 min)
- **7:00 PM** - Market opens (90 min)
- **8:30 PM** - Mid-session check (15 min)
- **10:00 PM** - Power hour prep (15 min)
- **1:30 AM** - Close + review (30 min)

### 5. **Security**
- Password-protected login
- Environment variable-based config
- No data logging
- .gitignore prevents secrets exposure

---

## 📈 Tracked Companies (5)

| Symbol | Company | Sector | Market Cap | P/E Ratio |
|--------|---------|--------|------------|-----------|
| NVDA | NVIDIA | AI Chips / Semiconductors | $2.75T | 38.5 |
| AAPL | Apple | Consumer Tech | $3.0T | 31.2 |
| MSFT | Microsoft | Cloud / AI / Enterprise | $2.9T | 33.8 |
| AMZN | Amazon | E-commerce / Cloud (AWS) | $1.95T | 35.1 |
| GOOGL | Alphabet | Search / AI / Cloud / Ads | $1.95T | 20.5 |

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: Next.js 16.2.3
- **UI Library**: React 19.2.5
- **Styling**: Tailwind CSS 4.2.2
- **State Management**: React Hooks (useState, useEffect)

### Backend
- **API Routes**: Next.js API Routes
- **Authentication**: Password-based login
- **External APIs**: 
  - Google Gemini API (AI analysis)
  - Yahoo Finance API (stock prices)
  - SEC EDGAR API (company filings)

### Infrastructure
- **Development**: Node.js 18+
- **Build**: Next.js production build
- **Deployment**: Azure, Vercel, or Docker

---

## 📊 Data Sources

### Level 1 (Official/Automated)
- **SEC EDGAR** - Company filings (10-K, 10-Q, 8-K)
- **Yahoo Finance** - Live stock prices (free)
- **Federal Reserve** - Economic data

### Level 4 (News)
- **Reuters** - Breaking financial news
- **Bloomberg** - Financial analysis

### Level 5 (Verification)
- **Yahoo Finance** - Charts, options, fundamentals
- **Alpha Vantage** - Historical data

---

## 📋 Risk Management Rules

1. **Max 20%** of capital in any single stock
2. **Stop-loss** at 8-10% below entry (always)
3. **Insider selling detected** → Reduce position by 50%
4. **2+ dimensions below 50** → Exit completely
5. **Never use more than 50%** of capital at once
6. **Never average down** on a losing position
7. **Max 2% total capital risk** per trade

---

## 💰 Cost Breakdown

| Service | Cost | Why Free |
|---------|------|----------|
| SEC EDGAR API | Free | Government service |
| Yahoo Finance | Free | Free tier available |
| Google Gemini | Free | Included with Gemini Pro |
| Azure Hosting | Free | Student credits ($100/yr) |
| GitHub | Free | Public repo on free plan |
| **Total Annual** | **$0** | Student/edu email |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Google Gemini API key (free from aistudio.google.com)
- GitHub account
- Azure/Vercel account (for deployment)

### Installation
```bash
# Clone repo
git clone https://github.com/Amandeep-maan/trading-command-center.git
cd trading-command-center/trading-system

# Install dependencies
npm install

# Create config
cp .env.example .env.local
# Edit .env.local with your Gemini API key, password, email

# Run locally
npm run dev
```

### Deployment
- **Azure Static Web Apps**: Recommended (free student credits)
- **Vercel**: Free tier with automatic deployments
- **Docker**: Container support for any cloud

---

## 📁 Project Structure

```
trading-command-center/
├── trading-system/                    # Next.js application
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.js               # Main dashboard
│   │   │   ├── layout.js             # Root layout
│   │   │   ├── globals.css           # Global styles
│   │   │   └── api/
│   │   │       ├── auth/             # Password login
│   │   │       ├── chat/             # Gemini AI endpoint
│   │   │       ├── price/            # Yahoo Finance prices
│   │   │       └── sec/              # SEC EDGAR filings
│   │   └── lib/
│   │       └── data.js               # Companies, schedule, rules
│   ├── package.json                  # Dependencies
│   ├── tailwind.config.js            # Styling config
│   ├── next.config.js                # Next.js config
│   └── .env.example                  # Config template
│
├── .github/
│   └── workflows/
│       └── ci.yml                    # GitHub Actions CI/CD
│
├── README.md                          # User guide
├── CONTRIBUTING.md                    # Developer guide
├── DEPLOYMENT.md                      # Deployment guide
├── CHANGELOG.md                       # Version history
├── LICENSE                           # MIT License
├── Dockerfile                        # Container setup
└── PROJECT_INFO.md                   # This file
```

---

## 🔄 API Endpoints

### Authentication
- `POST /api/auth` - Validate password login

### Market Data
- `GET /api/price?symbol=NVDA` - Get live stock price
- `GET /api/sec?symbol=NVDA` - Get latest SEC filings

### AI Analysis
- `POST /api/chat` - Send question to Gemini AI

---

## 🎓 Key Metrics & Scoring

### Scoring Dimensions (100 points each)
- **Fundamental** (30%) - P/E, EPS, revenue growth
- **Technical** (20%) - Charts, moving averages, RSI
- **Sentiment** (15%) - News, insider trades
- **Insider** (15%) - Form 4 filings, trades
- **Macro** (20%) - Interest rates, GDP, sector trends

---

## 📱 UI Components

- **Login Screen** - Password-protected access
- **Stock Cards** - Live price + latest filings per company
- **Chat Interface** - Ask AI analyst questions
- **Daily Schedule** - Phase-by-phase trading guidance
- **Risk Rules** - Display trading risk constraints
- **Dashboard** - Overview of all 5 stocks

---

## 🔐 Security Features

✅ Password-protected login  
✅ API keys in environment variables (never in code)  
✅ .gitignore prevents secret exposure  
✅ No user data stored or logged  
✅ Private dashboard (only you can access)  
✅ HTTPS encryption in production  

---

## 📊 Usage Example

**Morning (4:00 PM IST)**
1. Open dashboard
2. Login with your password
3. See live prices for NVDA, AAPL, MSFT, AMZN, GOOGL
4. Check latest SEC filings
5. Click "Ask AI" for pre-market analysis

**During Market (7:00 PM IST)**
1. Monitor stock prices in real-time
2. Ask AI for technical analysis
3. Track SEC filing updates

**After Market (1:30 AM IST)**
1. Get AI end-of-day report
2. Review trading journal
3. Prepare for next day

---

## 🚀 Deployment Options

### Option 1: Azure Static Web Apps ⭐ Recommended
- Free student credits
- Automatic deployment on push
- Built-in CI/CD
- Custom domain support

### Option 2: Vercel
- Free tier generous
- GitHub integration
- Automatic deployments
- Global CDN

### Option 3: Docker
- Container-based
- Can deploy anywhere
- Azure Container Instances
- Any cloud provider

---

## 📚 Documentation

- **README.md** - User guide & quick start
- **CONTRIBUTING.md** - Code guidelines & contribution process
- **DEPLOYMENT.md** - Step-by-step deployment guide
- **CHANGELOG.md** - Version history & roadmap
- **LICENSE** - MIT open source license

---

## 🔗 Repository Links

- **GitHub**: https://github.com/Amandeep-maan/trading-command-center
- **Issues**: https://github.com/Amandeep-maan/trading-command-center/issues
- **Discussions**: https://github.com/Amandeep-maan/trading-command-center/discussions

---

## 📈 Roadmap

### Current (v1.0)
✅ Live dashboard  
✅ SEC filing tracker  
✅ AI analyst  
✅ Daily schedule  
✅ Risk rules  

### Planned Features
- [ ] Portfolio tracking & P&L
- [ ] Custom price alerts
- [ ] Export reports (PDF/CSV)
- [ ] Advanced charting
- [ ] Backtesting framework
- [ ] Multi-user support
- [ ] Mobile app
- [ ] More data providers

---

## 💬 Support

**Questions?**
- 📖 Read [README.md](README.md)
- 🐛 Open [Issue](https://github.com/Amandeep-maan/trading-command-center/issues)
- 💬 Start [Discussion](https://github.com/Amandeep-maan/trading-command-center/discussions)

**Get Started:**
1. Clone: `git clone https://github.com/Amandeep-maan/trading-command-center.git`
2. Setup: `npm install && cp .env.example .env.local`
3. Get Key: https://aistudio.google.com
4. Run: `npm run dev`

---

**Made with ❤️ by Amandeep Maan**  
**License**: MIT | **Status**: Active Development | **Version**: 1.0.0
