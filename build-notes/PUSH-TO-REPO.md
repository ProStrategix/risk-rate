# Push Current Code to GitHub Repository

Run these commands in WSL:

## Option 1: If you haven't initialized git yet

```bash
# Navigate to project
cd "/mnt/c/Users/BrianCairns/Risk Assesor"

# Initialize git
git init

# Add remote
git remote add origin https://github.com/ProStrategix/risk-assessor.git

# Add all files
git add .

# Commit
git commit -m "Stop Point 1: Core Infrastructure Setup

- Express server with health check endpoint
- JSON database storage (Node 24 compatible)
- Configuration module
- Modern dependencies (busboy for file uploads)
- Project structure and documentation"

# Push to main branch
git branch -M main
git push -u origin main
```

## Option 2: If git is already initialized

```bash
# Navigate to project
cd "/mnt/c/Users/BrianCairns/Risk Assesor"

# Check current remotes
git remote -v

# If no remote or wrong remote, add/update it
git remote remove origin  # if exists
git remote add origin https://github.com/ProStrategix/risk-assessor.git

# Add all files
git add .

# Commit (if not already committed)
git commit -m "Stop Point 1: Core Infrastructure Setup

- Express server with health check endpoint
- JSON database storage (Node 24 compatible)
- Configuration module
- Modern dependencies (busboy for file uploads)
- Project structure and documentation"

# Push
git branch -M main
git push -u origin main
```

## If you get authentication errors:

You may need to use a personal access token or SSH:
- HTTPS with token: `https://YOUR_TOKEN@github.com/ProStrategix/risk-assessor.git`
- Or set up SSH keys and use: `git@github.com:ProStrategix/risk-assessor.git`

