# How to Upload TravelWise to GitHub

## Step-by-Step Guide

### Prerequisites
- Git installed on your system
- GitHub account created
- Project files ready

---

## Method 1: Using Command Line (Recommended)

### Step 1: Initialize Git Repository
```bash
git init
```

### Step 2: Add All Files
```bash
git add .
```

### Step 3: Make Your First Commit
```bash
git commit -m "Initial commit: TravelWise Smart Trip Cost Planner"
```

### Step 4: Create Repository on GitHub
1. Go to https://github.com
2. Click the **"+"** icon in the top right
3. Select **"New repository"**
4. Repository name: `travelwise-smart-trip-planner` (or any name you prefer)
5. Description: "Smart Trip Cost Planner - Plan your journey with confidence"
6. Choose **Public** or **Private**
7. **DO NOT** initialize with README, .gitignore, or license (we already have these)
8. Click **"Create repository"**

### Step 5: Connect Local Repository to GitHub
```bash
git remote add origin https://github.com/YOUR_USERNAME/travelwise-smart-trip-planner.git
```

Replace `YOUR_USERNAME` with your actual GitHub username.

### Step 6: Push to GitHub
```bash
git branch -M main
git push -u origin main
```

You'll be prompted for your GitHub username and password (use Personal Access Token if 2FA is enabled).

---

## Method 2: Using GitHub Desktop (GUI Method)

### Step 1: Download GitHub Desktop
- Download from: https://desktop.github.com/

### Step 2: Sign in to GitHub
- Open GitHub Desktop
- Sign in with your GitHub account

### Step 3: Add Local Repository
1. Click **"File"** → **"Add Local Repository"**
2. Browse to your project folder: `C:\Users\suraj mishra\Downloads\TravelWise Smart Trip Cost Planner`
3. Click **"Add repository"**

### Step 4: Commit Changes
1. Write commit message: "Initial commit: TravelWise Smart Trip Cost Planner"
2. Click **"Commit to main"**

### Step 5: Publish to GitHub
1. Click **"Publish repository"** button
2. Choose repository name and visibility
3. Click **"Publish repository"**

---

## Troubleshooting

### If you get authentication errors:
1. Use Personal Access Token instead of password:
   - Go to GitHub → Settings → Developer settings → Personal access tokens
   - Generate new token with `repo` permissions
   - Use token as password when pushing

### If you need to update .gitignore:
Make sure these are excluded:
- `node_modules/`
- `dist/`
- `.env` files
- Build artifacts

### Common Commands for Future Updates:
```bash
# Check status
git status

# Add changes
git add .

# Commit changes
git commit -m "Your commit message"

# Push to GitHub
git push
```

---

## Repository Structure on GitHub

Your repository will contain:
- ✅ Source code (src/)
- ✅ Configuration files (package.json, tsconfig.json, etc.)
- ✅ README.md
- ✅ .gitignore
- ❌ node_modules/ (excluded)
- ❌ dist/ (excluded)

---

## Next Steps After Uploading

1. **Add a good README.md** - Update with project description, features, screenshots
2. **Add topics/tags** - Help others find your project
3. **Enable GitHub Pages** - Deploy your app for free
4. **Add license** - Choose appropriate license (MIT recommended)

---

## Quick Reference

```bash
# Initialize
git init

# Add files
git add .

# Commit
git commit -m "Initial commit"

# Add remote (replace with your repo URL)
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# Push
git push -u origin main
```

