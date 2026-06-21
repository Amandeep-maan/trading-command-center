# Deployment Guide

Complete guide to deploying Trading Command Center to production.

## Prerequisites

- Git repository pushed to GitHub
- Node.js 18+ installed locally
- One of:
  - Azure account (free student credits)
  - Vercel account (free tier available)
  - Docker & Docker Hub account

## Option 1: Azure Static Web Apps (Recommended)

### Step 1: Create Static Web App

1. Go to [Azure Portal](https://portal.azure.com)
2. Click "Create a resource"
3. Search for "Static Web Apps" and select it
4. Click "Create"

### Step 2: Configure

Fill in the form:
- **Subscription:** Your student subscription
- **Resource Group:** Create new → `trading-command-center`
- **Name:** `trading-command-center`
- **Region:** East US (or closest to you)
- **Plan type:** Free
- **Source:** GitHub
- **GitHub account:** Sign in and authorize
- **Organization:** Select your account
- **Repository:** `trading-command-center`
- **Branch:** `main`

### Step 3: Build Configuration

- **Build presets:** Next.js
- **App location:** `trading-system`
- **API location:** Leave blank
- **Output location:** `.next`

### Step 4: Review and Create

Click "Create" and wait for deployment (2-3 minutes).

### Step 5: Add Environment Variables

1. Go to your Static Web App resource
2. **Settings** → **Configuration**
3. **Application settings** → Add each variable:

```
LOGIN_PASSWORD = your_password_here
GEMINI_API_KEY = your_gemini_key_here
SEC_USER_AGENT = Your Name your@email.com
```

4. **Save**

### Step 6: Test

1. Get your app URL from the resource overview
2. Visit the URL in your browser
3. Login with your `LOGIN_PASSWORD`
4. Verify all features work

---

## Option 2: Vercel (Fast & Simple)

### Step 1: Connect GitHub

1. Go to [Vercel](https://vercel.com)
2. Sign up with GitHub
3. Click "Import Project"
4. Select `trading-command-center` repository

### Step 2: Configure

- **Framework Preset:** Next.js
- **Root Directory:** `./trading-system`
- **Environment Variables:**
  - `LOGIN_PASSWORD`
  - `GEMINI_API_KEY`
  - `SEC_USER_AGENT`

### Step 3: Deploy

Click "Deploy" and wait (1-2 minutes).

**Pros:**
- One-click GitHub integration
- Automatic deployments on push
- Free tier with generous limits

**Cons:**
- Free tier has rate limits

---

## Option 3: Docker on Azure Container Instances

### Step 1: Build Docker Image

```bash
# From project root
docker build -t trading-command-center:latest .

# Tag for Docker Hub
docker tag trading-command-center:latest YOUR_USERNAME/trading-command-center:latest

# Push to Docker Hub
docker login
docker push YOUR_USERNAME/trading-command-center:latest
```

### Step 2: Create Container Instance

1. Go to [Azure Portal](https://portal.azure.com)
2. **Create a resource** → **Container Instances**
3. **Basics:**
   - **Container name:** `trading-command-center`
   - **Image source:** Docker Hub
   - **Image:** `YOUR_USERNAME/trading-command-center:latest`
   - **OS:** Linux
   - **Size:** 1 vCPU, 1.5 GB RAM

4. **Networking:**
   - **Ports:** 3000

5. **Environment variables:**
   - `LOGIN_PASSWORD`
   - `GEMINI_API_KEY`
   - `SEC_USER_AGENT`

6. **Review + Create**

---

## Option 4: GitHub Pages (Static Export)

> ⚠️ **Note:** This only works if you remove server-side features.

Not recommended for this project due to API endpoints.

---

## Continuous Deployment Setup

### Auto-Deploy on Push

Azure Static Web Apps deploys automatically when you push to `main`:

```bash
# Make changes locally
git add .
git commit -m "Update dashboard"
git push origin main

# Azure builds and deploys automatically (watch in GitHub Actions)
```

### Manual Deployment

If you need to trigger manually:

```bash
# Azure CLI
az staticwebapp create \
  --name trading-command-center \
  --resource-group trading-command-center \
  --source https://github.com/YOUR_USERNAME/trading-command-center \
  --branch main \
  --login-with-github
```

---

## Production Checklist

Before going live:

- [ ] Test login works
- [ ] Test stock price API
- [ ] Test SEC filing API
- [ ] Test Gemini AI chat
- [ ] Verify all environment variables are set
- [ ] Check browser console for errors
- [ ] Test on mobile device
- [ ] Verify HTTPS is enabled
- [ ] Check performance (use DevTools Lighthouse)

---

## Monitoring & Logs

### Azure Static Web Apps

1. Go to resource → **Monitoring** → **Log stream**
2. Watch real-time logs as users access your app

### Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Select your project
3. **Analytics** or **Logs** tabs

### Docker Container

```bash
# View logs
az container logs --resource-group trading-command-center \
  --name trading-command-center

# Or use Azure Portal:
# Resource → Container logs
```

---

## Troubleshooting Deployment

**"Build failed"**
- Check Node.js version (needs 18+)
- Verify `trading-system/package.json` exists
- Check build logs in Azure/Vercel

**"Environment variables not working"**
- Redeploy after adding variables
- Clear browser cache
- Check variable names match exactly

**"API endpoints returning 404"**
- Verify files in `src/app/api/` exist
- Check Next.js API routes configuration
- Review deployment logs

**"Slow performance"**
- Use DevTools Lighthouse audit
- Check if APIs are rate-limited
- Optimize images

---

## Rollback

### Azure

```bash
# Redeploy previous version
az staticwebapp linked-backend disconnect \
  --name trading-command-center

# Or manually redeploy from GitHub:
# Go to resource → Deployments → select previous → Redeploy
```

### Vercel

Click **Deployments** → **Select previous** → **Promote to Production**

---

## Updating in Production

### Safe Deployment Process

```bash
# 1. Test locally
npm run dev
# ...test everything...

# 2. Commit and push
git add .
git commit -m "Feature: Add portfolio tracking"
git push origin main

# 3. Monitor deployment
# Azure: Check GitHub Actions → Workflows
# Vercel: Watch Deployments dashboard

# 4. Verify on live URL
# Click the deployment link and test

# 5. Roll back if needed
# Azure/Vercel: One-click rollback from deployments list
```

---

## Custom Domain

### Add Domain to Azure Static Web Apps

1. Go to your resource → **Custom domains**
2. **Add custom domain**
3. Enter your domain name
4. Follow DNS instructions (varies by provider)

### Add Domain to Vercel

1. Go to project **Settings** → **Domains**
2. Enter your domain
3. Follow DNS instructions

---

## Cost Estimation

| Service | Cost | Notes |
|---------|------|-------|
| Azure Static Web Apps | Free | Generously free tier |
| Azure Container Instances | $0.0015/hour | ~$11/month if always on |
| Vercel | Free | With paid tier available |
| Gemini API | Free | With Pro subscription |
| Bandwidth | Free | Most providers include it |
| **Total** | **Free-$15/month** | Highly scalable |

---

## Getting Help

- 📖 [Azure Docs](https://learn.microsoft.com/en-us/azure/)
- 📖 [Vercel Docs](https://vercel.com/docs)
- 📖 [Next.js Deployment](https://nextjs.org/docs/deployment)
- 🐛 [Report Issues](https://github.com/Amandeep-maan/trading-command-center/issues)

---

**Happy deploying! 🚀**
