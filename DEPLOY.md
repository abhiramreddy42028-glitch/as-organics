# 🌿 aS Organics — Deployment Guide

Deploy the site so anyone in the world can access it.
Uses **GitHub** + **Render** (backend, free) + **Vercel** (frontend, free).

---

## Step 1 — Install Git
Download and install Git from: https://git-scm.com/download/win
After install, restart your terminal.

---

## Step 2 — Push to GitHub

1. Go to https://github.com and create a free account if you don't have one.
2. Click **New Repository**, name it `as-organics`, set it to Public, click **Create**.
3. Open a terminal in `C:\Users\abhir\OneDrive\Desktop\kiro folder\grocery-app` and run:

```bash
git init
git add .
git commit -m "aS Organics initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/as-organics.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

---

## Step 3 — Deploy Backend on Render (Free)

1. Go to https://render.com and sign up with your GitHub account.
2. Click **New → Web Service**.
3. Connect your `as-organics` GitHub repo.
4. Set these settings:
   - **Name:** `as-organics-api`
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Free
5. Add Environment Variable:
   - Key: `DB_PATH`  Value: `/opt/render/project/src/grocery.db`
6. Click **Create Web Service**.
7. Wait ~2 minutes. You'll get a URL like:
   `https://as-organics-api.onrender.com`
   **Copy this URL.**

---

## Step 4 — Deploy Frontend on Vercel (Free)

1. Go to https://vercel.com and sign up with your GitHub account.
2. Click **Add New → Project**.
3. Import your `as-organics` GitHub repo.
4. Set these settings:
   - **Root Directory:** `frontend`
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Add Environment Variable:
   - Key: `VITE_API_URL`
   - Value: `https://as-organics-api.onrender.com`  ← paste your Render URL
6. Click **Deploy**.
7. In ~1 minute you'll get a live URL like:
   `https://as-organics.vercel.app`

---

## Done! 🎉

Share `https://as-organics.vercel.app` with anyone — it's live worldwide.

**Admin login:** abhi1234 / abhi1212@

---

## Updating the site later

Whenever you make changes, just run:
```bash
git add .
git commit -m "update"
git push
```
Both Render and Vercel will auto-redeploy.
