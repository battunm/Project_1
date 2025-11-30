# Deployment Guide - Certification Tracker

This guide will help you deploy your Certification Tracker application to the web for free.

## Option 1: Deploy to Vercel (Recommended - Easiest)

### Step 1: Prepare Your Project

1. Make sure you have a GitHub account
2. Push your code to GitHub:
   ```bash
   cd C:\Users\Nanda Maneeswar\.gemini\antigravity\scratch\certification-tracker
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click **"Sign Up"** and sign in with GitHub
3. Click **"Add New Project"**
4. Import your `certification-tracker` repository
5. Vercel will auto-detect it's a Vite project
6. Click **"Deploy"**
7. Wait 1-2 minutes - Done! ✅

Your site will be live at: `https://your-project-name.vercel.app`

---

## Option 2: Deploy to Netlify

### Step 1: Build Your Project

```bash
npm run build
```

This creates a `dist` folder with your production files.

### Step 2: Deploy to Netlify

**Method A: Drag & Drop (Fastest)**
1. Go to [netlify.com](https://netlify.com)
2. Sign up/Login
3. Drag the `dist` folder to the deployment zone
4. Done! ✅

**Method B: GitHub Integration**
1. Push code to GitHub (same as Vercel)
2. Go to [netlify.com](https://netlify.com)
3. Click **"Add new site"** → **"Import an existing project"**
4. Connect GitHub and select your repo
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click **"Deploy"**

Your site will be live at: `https://your-project-name.netlify.app`

---

## Option 3: Deploy to GitHub Pages

### Step 1: Install gh-pages

```bash
npm install --save-dev gh-pages
```

### Step 2: Update package.json

Add these lines to `package.json`:

```json
{
  "homepage": "https://YOUR_USERNAME.github.io/certification-tracker",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

### Step 3: Update vite.config.js

Add base path:

```javascript
export default defineConfig({
  plugins: [react()],
  base: '/certification-tracker/'
})
```

### Step 4: Deploy

```bash
npm run deploy
```

Your site will be live at: `https://YOUR_USERNAME.github.io/certification-tracker`

---

## Quick Deployment Commands

### For Vercel (after initial setup):
```bash
npm install -g vercel
vercel
```

### For Netlify (after initial setup):
```bash
npm install -g netlify-cli
netlify deploy --prod
```

---

## Important Notes

⚠️ **Data Persistence**: This app uses `localStorage`, so data is stored in the browser. Each user will have their own local data.

⚠️ **HTTPS**: All deployment platforms provide free HTTPS automatically.

⚠️ **Custom Domain**: You can add a custom domain on Vercel/Netlify for free.

---

## Recommended: Vercel

✅ Easiest setup  
✅ Auto-deploys on git push  
✅ Free SSL certificate  
✅ Great performance  
✅ No configuration needed

---

## Need Help?

If you encounter any issues:
1. Check the build logs
2. Make sure `npm run build` works locally
3. Verify all dependencies are in `package.json`
