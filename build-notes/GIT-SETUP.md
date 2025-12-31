# Git Setup & Push Commands

Run these commands in your WSL terminal:

## 1. Navigate to Project
```bash
cd "/mnt/c/Users/BrianCairns/Risk Assesor"
```

## 2. Initialize Git (if not already done)
```bash
git init
```

## 3. Add All Files
```bash
git add .
```

## 4. Create Initial Commit
```bash
git commit -m "Stop Point 1: Core Infrastructure Setup

- Express server with health check endpoint
- JSON database storage (Node 24 compatible)
- Configuration module
- Modern dependencies (busboy for file uploads)
- Project structure and documentation"
```

## 5. Create Repository on GitHub/GitLab (if needed)
- Go to GitHub.com (or your Git provider)
- Create a new repository (don't initialize with README)
- Copy the repository URL

## 6. Add Remote and Push
```bash
# Add your remote (replace with your actual repo URL)
git remote add origin https://github.com/YOUR_USERNAME/risk-assessor.git

# Or if using SSH:
# git remote add origin git@github.com:YOUR_USERNAME/risk-assessor.git

# Push to repository
git branch -M main
git push -u origin main
```

## Alternative: If Repository Already Exists
```bash
# If you already have a remote set up:
git remote -v  # Check existing remotes

# If you need to change the remote:
git remote set-url origin YOUR_REPO_URL

# Then push:
git push -u origin main
```

---

**Note:** Make sure you have git configured in WSL:
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

