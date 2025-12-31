# Fix Node.js Version Issue

The problem: `better-sqlite3` doesn't support Node.js v24 yet.

## Solution: Use Node.js v20 LTS

Run these commands in WSL:

### 1. Check Current Node Version
```bash
node -v
```

### 2. If using nvm (Node Version Manager):
```bash
# Install Node.js v20 LTS
nvm install 20

# Use Node.js v20
nvm use 20

# Verify
node -v
# Should show: v20.x.x
```

### 3. If NOT using nvm:
```bash
# You'll need to install nvm first, or manually install Node.js v20
# Install nvm:
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Reload shell
source ~/.bashrc

# Then follow step 2 above
```

### 4. Clean and Reinstall Dependencies
```bash
# Remove node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall with correct Node version
npm install
```

### 5. Test Server
```bash
node server.js
```

---

## Alternative: Use sql.js (Pure JavaScript SQLite)

If you can't change Node versions, we can switch to `sql.js` which is pure JavaScript and doesn't require compilation. Let me know if you want this option.

