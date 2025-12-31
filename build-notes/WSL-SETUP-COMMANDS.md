# WSL Setup Commands

Run these commands in your WSL terminal, one at a time:

## 1. Navigate to Project Directory

```bash
cd "/mnt/c/Users/BrianCairns/Risk Assesor"
```

## 2. Verify Files Are Present

```bash
ls -la
```

You should see: `package.json`, `server.js`, `config/`, `db/`, etc.

## 3. Install Dependencies

```bash
npm install
```

This should work smoothly in WSL (no Python/build tools needed).

## 4. Test Server Startup

```bash
node server.js
```

You should see:
- ✅ Database initialized message
- ✅ Server running on http://localhost:3000
- ✅ Health check URL

## 5. Test Health Endpoint (in a new WSL terminal)

Open a new WSL terminal and run:

```bash
curl http://localhost:3000/health
```

Expected response:
```json
{"status":"ok","timestamp":"...","service":"risk-assessor"}
```

## 6. Verify Database Created

```bash
ls -la *.db
```

You should see `risk-assessor.db` file.

## 7. Test Database (Optional - verify we can insert/query)

```bash
sqlite3 risk-assessor.db "SELECT name FROM sqlite_master WHERE type='table';"
```

Should show: `assessments` and `results` tables.

---

## If You Get Errors:

**"Cannot find module" errors:**
- Run `npm install` again

**Port already in use:**
- Kill the process: `pkill -f "node server.js"`
- Or change port in `config/index.js`

**Permission errors:**
- You might need to run: `chmod +x server.js` (though not usually needed)

---

## Once Everything Works:

Type `Ctrl+C` to stop the server, then let me know and we'll proceed to **Stop Point 2**!

