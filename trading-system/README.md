# AI Trading Command Center — Setup Guide

## What This Is
Your private, password-protected trading command center website.
- Live data from SEC EDGAR + Yahoo Finance (free, automated)
- AI analyst powered by Gemini (free with your Pro subscription)
- Daily schedule in IST timezone
- Only YOU can access it (password login)

## What You Need
1. **Gemini API Key** (free) — from aistudio.google.com
2. **GitHub account** (you have Student Pack)
3. **Azure account** (you have student credits)
4. **Node.js** installed on your laptop — download from nodejs.org

---

## STEP 1: Get Your Gemini API Key (2 minutes)

1. Go to https://aistudio.google.com
2. Sign in with your Google account (the one with Gemini Pro)
3. Click "Get API Key" in the sidebar
4. Click "Create API Key in new project"
5. Copy the key — save it in a text file

---

## STEP 2: Set Up The Project On Your Laptop (5 minutes)

Open your terminal (Command Prompt on Windows, Terminal on Mac) and run:

```bash
# 1. Create a folder and copy the project files there
# (You already have the files from Claude — they're in the zip)

# 2. Go into the project folder
cd trading-system

# 3. Install dependencies
npm install

# 4. Create your private config file
cp .env.example .env.local

# 5. Edit .env.local with your details:
#    LOGIN_PASSWORD=your_chosen_password
#    GEMINI_API_KEY=your_gemini_key_here
#    SEC_USER_AGENT=YourName your_email@example.com
```

Edit `.env.local` in any text editor (Notepad, VS Code, etc.)

---

## STEP 3: Test Locally (2 minutes)

```bash
npm run dev
```

Open http://localhost:3000 in your browser.
Enter your password. You should see the dashboard with live stock data.

---

## STEP 4: Deploy to Azure (Free with Student Credits)

### Option A: Azure Static Web Apps (Easiest)

1. Push your code to GitHub:
```bash
git init
git add .
git commit -m "Trading command center"
git remote add origin https://github.com/YOUR_USERNAME/trading-system.git
git push -u origin main
```

2. Go to https://portal.azure.com
3. Search for "Static Web Apps" → Create
4. Connect your GitHub repository
5. Build preset: Next.js
6. Add environment variables in Azure portal:
   - LOGIN_PASSWORD = your_password
   - GEMINI_API_KEY = your_key
   - SEC_USER_AGENT = YourName email@example.com
7. Click Create — Azure deploys automatically

### Option B: Azure App Service

1. Install Azure CLI: https://docs.microsoft.com/en-us/cli/azure/install-azure-cli
2. Run:
```bash
az login
az webapp up --name my-trading-system --runtime "NODE:18-lts"
```
3. Set environment variables:
```bash
az webapp config appsettings set --name my-trading-system \
  --settings LOGIN_PASSWORD=your_password \
  GEMINI_API_KEY=your_key \
  SEC_USER_AGENT="YourName email@example.com"
```

---

## STEP 5: Use It Daily

1. Open your website URL (Azure gives you one like: my-trading-system.azurewebsites.net)
2. Login with your password
3. Follow the Daily Schedule tab — each phase has an "Ask AI" button
4. Dashboard shows live prices + SEC filings automatically
5. AI Analyst tab for any custom questions

---

## File Structure

```
trading-system/
├── .env.example          ← Copy to .env.local, add your keys
├── .gitignore            ← Keeps secrets out of GitHub
├── next.config.js        ← Next.js configuration
├── package.json          ← Dependencies
├── tailwind.config.js    ← Styling
├── postcss.config.js     ← CSS processing
├── src/
│   ├── app/
│   │   ├── globals.css   ← Global styles
│   │   ├── layout.js     ← Root layout
│   │   ├── page.js       ← Main dashboard (everything)
│   │   └── api/
│   │       ├── auth/route.js   ← Password login
│   │       ├── sec/route.js    ← SEC EDGAR data (free)
│   │       ├── price/route.js  ← Yahoo Finance prices (free)
│   │       └── chat/route.js   ← Gemini AI analyst
│   └── lib/
│       └── data.js       ← Companies, sources, schedule data
```

---

## Cost: $0

- SEC EDGAR API: Free forever, no key needed
- Yahoo Finance data: Free, no key needed
- Gemini API: Free with your Pro subscription
- Azure hosting: Free with student credits ($100/year)
- GitHub: Free with Student Pack
- Domain: Free subdomain from Azure

---

## Security

- Password-protected login
- API keys stored in environment variables (never in code)
- .gitignore prevents secrets from reaching GitHub
- Only you know the password and URL

---

## Troubleshooting

**"Gemini API key not configured"** → Check your .env.local file has GEMINI_API_KEY set

**Stock prices show "N/A"** → Yahoo Finance may be temporarily rate-limiting. Wait 60 seconds and refresh.

**SEC filings not loading** → Make sure SEC_USER_AGENT in .env.local has your name and email

**Can't login** → Check LOGIN_PASSWORD in .env.local matches what you're typing
