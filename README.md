# Trading Command Center

A private, AI-powered trading dashboard that combines live market data with intelligent analysis. Built with Next.js, powered by Google Gemini AI.

[![Node.js CI](https://github.com/Amandeep-maan/trading-command-center/workflows/Node.js%20CI/badge.svg)](https://github.com/Amandeep-maan/trading-command-center/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Features

✨ **Real-time Market Data** — Live stock prices from Yahoo Finance  
📊 **SEC Intelligence** — Automated filings from SEC EDGAR  
🤖 **AI Analyst** — Get insights powered by Google Gemini  
🔐 **Private & Secure** — Password-protected access  
📱 **Responsive Design** — Works on desktop and mobile  
🚀 **Zero Cost** — All APIs and hosting free or student-priced  

## Quick Start

### Prerequisites

- Node.js 18+ ([download](https://nodejs.org))
- Google Gemini API key ([get free](https://aistudio.google.com))
- A terminal/command prompt

### Local Setup (5 minutes)

```bash
# Clone the repository
git clone https://github.com/Amandeep-maan/trading-command-center.git
cd trading-command-center/trading-system

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local

# Edit .env.local with your settings
# - LOGIN_PASSWORD: Choose a password for login
# - GEMINI_API_KEY: Your Gemini API key
# - SEC_USER_AGENT: Your name and email
nano .env.local  # or open in any editor

# Run development server
npm run dev
```

Open http://localhost:3000 and log in with your password.

## Deployment

### Azure Static Web Apps (Recommended)

1. **Push to GitHub** — Your code is already on GitHub
2. **Go to Azure Portal** — https://portal.azure.com
3. **Create Static Web App**
   - Link your GitHub repo
   - Build preset: Next.js
4. **Add Secrets** in Azure (Settings → Configuration)
   - `LOGIN_PASSWORD`: Your login password
   - `GEMINI_API_KEY`: Your Gemini key
   - `SEC_USER_AGENT`: Your name and email
5. **Deploy** — Azure automatically builds and deploys on push

### Docker (Alternative)

```bash
docker build -t trading-command-center .
docker run -p 3000:3000 \
  -e LOGIN_PASSWORD=yourpass \
  -e GEMINI_API_KEY=yourkey \
  -e SEC_USER_AGENT="Your Name your@email.com" \
  trading-command-center
```

## Project Structure

```
trading-command-center/
├── trading-system/
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.js          ← Main dashboard
│   │   │   ├── layout.js        ← Root layout
│   │   │   ├── globals.css      ← Global styles
│   │   │   └── api/
│   │   │       ├── auth/        ← Password login
│   │   │       ├── chat/        ← Gemini AI endpoint
│   │   │       ├── price/       ← Stock prices (Yahoo Finance)
│   │   │       └── sec/         ← SEC filings (EDGAR)
│   │   └── lib/
│   │       └── data.js          ← Companies & config
│   ├── package.json
│   ├── tailwind.config.js
│   └── .env.example
├── .github/
│   └── workflows/
│       └── ci.yml               ← CI/CD pipeline
├── .gitignore
├── CONTRIBUTING.md
└── README.md
```

## Configuration

Create `.env.local` in the `trading-system` directory:

```env
# Required: Login password (choose something secure)
LOGIN_PASSWORD=your_secure_password_here

# Required: Google Gemini API Key (free with Pro)
GEMINI_API_KEY=your_gemini_api_key_here

# Required: SEC API requires a User-Agent header
SEC_USER_AGENT=YourName your_email@example.com

# Optional: API timeout in milliseconds (default: 10000)
API_TIMEOUT=10000
```

### Getting Keys

**Gemini API:**
1. Go to [Google AI Studio](https://aistudio.google.com)
2. Click "Get API Key"
3. Create a new API key in your project
4. Copy and paste into `.env.local`

**SEC User-Agent:**
- Required by SEC EDGAR API
- Use your actual name and email

## Available Scripts

```bash
npm run dev      # Start development server (localhost:3000)
npm run build    # Production build
npm run start    # Start production server
```

## Cost Breakdown

| Service | Cost | Notes |
|---------|------|-------|
| SEC EDGAR API | Free | No key required, public data |
| Yahoo Finance | Free | No key required, free tier |
| Google Gemini | Free | Included with Gemini Pro subscription |
| Azure Hosting | Free | $100/year student credits |
| GitHub | Free | Public/private repos |
| **Total** | **$0/month** | With student/edu email |

## Security

🔒 **How We Keep Your Data Safe:**
- Passwords are verified locally, never transmitted
- API keys stored only in environment variables
- `.gitignore` prevents secrets from reaching GitHub
- No data is logged or tracked
- Your dashboard is private (password-protected)

⚠️ **Important:**
- Never commit `.env.local` to GitHub
- Change your login password regularly
- Keep your Gemini API key secret
- Don't share your dashboard URL publicly

## Features in Detail

### Dashboard
Real-time view of tracked companies with:
- Current stock prices (Yahoo Finance)
- 52-week highs/lows
- Trading volume
- Sector information

### Daily Schedule
Follow a structured trading day with IST timezone:
- **Pre-Market** (9:00 AM) — Market setup
- **Market Open** (9:15 AM) — Trading begins
- **Mid-Day** (12:00 PM) — Market analysis
- **Market Close** (3:30 PM) — End-of-day review
- **After Hours** (4:00 PM) — Next-day prep

Each phase has an "Ask AI" button for instant analysis.

### SEC Filings
Automatically tracks:
- 10-K (Annual reports)
- 10-Q (Quarterly reports)
- 8-K (Current reports)
- Proxy statements (DEF 14A)

### AI Analyst
Ask custom questions about any company or market:
- Earnings analysis
- Market trends
- Company news interpretation
- Investment questions

## Troubleshooting

**Issue:** "Gemini API key not configured"
- **Fix:** Check `GEMINI_API_KEY` in `.env.local` is set correctly

**Issue:** Stock prices showing "N/A"
- **Fix:** Yahoo Finance may be rate-limiting. Wait 60 seconds and refresh.

**Issue:** SEC filings not loading
- **Fix:** Verify `SEC_USER_AGENT` includes your name and email

**Issue:** Can't login
- **Fix:** Check `LOGIN_PASSWORD` matches what you typed (case-sensitive)

**Issue:** "Cannot find module 'next'"
- **Fix:** Run `npm install` in the `trading-system` directory

## Contributing

Found a bug or want to add a feature? See [CONTRIBUTING.md](CONTRIBUTING.md)

## Roadmap

- [ ] Portfolio tracking
- [ ] Custom alerts for price changes
- [ ] Export reports to PDF
- [ ] Mobile app
- [ ] Multi-user support
- [ ] Advanced charting
- [ ] Backtesting framework

## License

MIT License — See [LICENSE](LICENSE) file

## Support

- 📖 [Documentation](CONTRIBUTING.md)
- 🐛 [Report Issues](https://github.com/Amandeep-maan/trading-command-center/issues)
- 💬 [Discussions](https://github.com/Amandeep-maan/trading-command-center/discussions)

---

**Made with ❤️ by Amandeep Maan**

**Get your Gemini API key:** https://aistudio.google.com  
**Next.js docs:** https://nextjs.org/docs  
**Tailwind CSS:** https://tailwindcss.com
