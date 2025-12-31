# Knowledge Gaps Analysis - Risk Assessor Project (Updated After Research)

## Research Completed Using Available Resources

### Resources Used:
1. ✅ **Express.js Documentation** - Routing, middleware, body parsing
2. ✅ **SQLite (better-sqlite3)** - Database setup and CRUD operations
3. ✅ **Docker Documentation** - Container operations, port publishing
4. ✅ **Axios** - HTTP client for API communication
5. ⚠️ **SmolLM2/Model Runner** - Limited information found (needs further research)

---

## Updated Knowledge Gaps Assessment

### 1. Docker Model Runner with SmolLM2 ⚠️ PARTIALLY RESOLVED
**Previous Status:** HIGH Risk

**Research Findings:**
- ✅ Understand Docker container setup and port publishing (`docker run -p host:container`)
- ✅ Understand HTTP communication with containers
- ⚠️ **Still Need:** Specific SmolLM2 Docker image/container setup
- ⚠️ **Still Need:** Model Runner API endpoint structure and request/response format
- ⚠️ **Still Need:** How to configure SmolLM2 for structured JSON output

**Remaining Gap Synopsis:**
- Need to identify the correct Docker image for SmolLM2
- Need to understand the API endpoint format (likely `/generate` or `/completion`)
- Need to understand prompt structure for JSON output
- Need to handle container lifecycle (start, stop, health checks)

**Degree of Impairment / Risk:** **MEDIUM** - Docker basics understood, but specific LLM container implementation details needed.

---

### 2. LLM Prompt Engineering & Output Structure ⚠️ PARTIALLY RESOLVED
**Previous Status:** HIGH Risk

**Research Findings:**
- ✅ Understand HTTP client usage (Axios) for API communication
- ✅ Understand JSON parsing in Express
- ⚠️ **Still Need:** User-provided definitions and rules
- ⚠️ **Still Need:** Prompt template structure
- ⚠️ **Still Need:** JSON schema validation approach

**Remaining Gap Synopsis:**
- **CRITICAL:** Awaiting user-provided:
  - Definitions for parsing (what entities/concepts to extract)
  - 5-6 rules for violation checking
  - Expected confidence/alpha calculation methodology
- Need to design prompt template that ensures JSON output
- Need to implement JSON schema validation
- Need to handle LLM response parsing and error handling

**Degree of Impairment / Risk:** **HIGH** - Technical implementation understood, but business logic specifications are critical blockers.

---

### 3. Express.js API Architecture ✅ RESOLVED
**Previous Status:** MEDIUM Risk

**Research Findings:**
- ✅ Express server setup: `const app = express()`
- ✅ Routing: `app.get()`, `app.post()`, `app.put()`, `app.route()`
- ✅ Middleware: `express.json()`, `express.urlencoded()`, `express.text()`
- ✅ Router modules for organization
- ✅ Error handling patterns
- ✅ HTTP client: Axios for making requests to LLM container
- ⚠️ **Still Need:** File upload middleware (multer or express-fileupload)

**Remaining Gap Synopsis:**
- Need to implement file upload handling (multer package recommended)
- Need to handle both string input and .txt file uploads
- Need to implement logging middleware
- Need to structure routes for: `/api/assess` (POST), `/api/results/:id` (GET)

**Degree of Impairment / Risk:** **LOW** - Core Express knowledge acquired. File upload is a simple addition.

---

### 4. Database Selection & CRUD Operations ✅ RESOLVED
**Previous Status:** LOW-MEDIUM Risk

**Research Findings:**
- ✅ SQLite with better-sqlite3 library
- ✅ Database initialization: `new Database('file.db')`
- ✅ Prepared statements: `db.prepare('SELECT ...')`
- ✅ CRUD operations: `.get()`, `.all()`, `.run()`
- ✅ Transactions: `db.transaction()`
- ⚠️ **Still Need:** Schema design (depends on LLM output structure)

**Remaining Gap Synopsis:**
- Schema design pending LLM output structure
- Likely tables: `assessments` (id, input_text, created_at), `results` (id, assessment_id, findings JSON, confidence scores)
- Migration strategy for Phase 2 compatibility

**Degree of Impairment / Risk:** **LOW** - Technical implementation clear. Schema design is straightforward once output structure is known.

---

### 5. Frontend Implementation (MJS or React) ✅ RESOLVED
**Previous Status:** LOW Risk

**Research Findings:**
- ✅ Both MJS and React are viable options
- ✅ File upload: HTML5 `<input type="file">` or React file upload libraries
- ✅ HTTP client: Fetch API or Axios
- ✅ JSON parsing: `JSON.parse()` or automatic with Axios
- ✅ Display: Simple table/card layout for results

**Recommendation:** 
- **MJS (Vanilla JavaScript)** - Simpler, faster to implement for "bare bones" requirement
- **React** - Better if more complex UI needed later

**Remaining Gap Synopsis:**
- Choose MJS for simplicity (recommended)
- Implement file input with drag-and-drop
- Display results in table format with confidence scores highlighted

**Degree of Impairment / Risk:** **LOW** - Both technologies well-understood. Choice is preference-based.

---

### 6. System Integration & Data Flow ✅ RESOLVED
**Previous Status:** MEDIUM Risk

**Research Findings:**
- ✅ Express can handle file uploads and text input
- ✅ Axios can make HTTP requests to Docker container (localhost:port)
- ✅ SQLite can store results
- ✅ Express can serve JSON responses to frontend
- ✅ Error handling patterns understood

**Data Flow Design:**
```
1. UI → POST /api/assess (with text or file)
2. API → Parse input (string or read file)
3. API → POST http://localhost:LLM_PORT/generate (with prompt)
4. LLM → Return JSON response
5. API → Validate and parse JSON
6. API → Store in SQLite
7. API → Return assessment ID to UI
8. UI → GET /api/results/:id
9. API → Query SQLite and return results
10. UI → Display results
```

**Remaining Gap Synopsis:**
- Implement timeout handling for LLM requests (may take time)
- Implement retry logic for container communication
- Add health check endpoint for LLM container
- Error handling at each step

**Degree of Impairment / Risk:** **LOW** - Integration pattern is clear. Implementation is straightforward.

---

### 7. Missing Specifications ⚠️ CRITICAL BLOCKER
**Previous Status:** CRITICAL Risk

**Status:** **UNCHANGED - REQUIRES USER INPUT**

**Critical Information Still Needed:**
1. **Definitions for parsing** - What entities/concepts should the LLM extract?
2. **5-6 Rules for violation checking** - What are the specific rules?
3. **Expected JSON schema** - Exact structure of the output
4. **Confidence/Alpha calculation** - How should these be computed?
5. **Performance requirements** - Response time expectations?
6. **Deployment environment** - Local development or production?

**Degree of Impairment / Risk:** **CRITICAL** - Cannot proceed with LLM implementation without these specifications.

---

## Summary of Changes

### Gaps Resolved (Technical Implementation):
- ✅ Express.js API architecture
- ✅ SQLite database operations
- ✅ Docker container basics
- ✅ HTTP client communication
- ✅ Frontend implementation approach
- ✅ System integration patterns

### Gaps Partially Resolved:
- ⚠️ Docker Model Runner - Understand Docker, need SmolLM2 specifics
- ⚠️ LLM Prompt Engineering - Understand HTTP/JSON, need business logic specs

### Gaps Still Critical:
- 🔴 Missing Specifications - **REQUIRES USER INPUT**

---

## Next Steps

### Immediate Actions:
1. **Request from User:**
   - Definitions for text parsing
   - 5-6 rules for violation checking
   - Expected JSON output schema
   - Confidence/alpha calculation method

2. **Research Needed:**
   - SmolLM2 Docker image and setup
   - Model Runner API documentation
   - Prompt engineering for structured JSON output

3. **Implementation Ready:**
   - Express server structure
   - SQLite database setup
   - File upload handling
   - HTTP client integration
   - Frontend basic structure

---

## Confidence Level After Research

**Overall Confidence: 75%**

**Breakdown:**
- Express.js API: **95%** ✅
- SQLite Database: **90%** ✅
- Docker Basics: **85%** ✅
- HTTP Communication: **90%** ✅
- Frontend: **85%** ✅
- LLM Integration: **40%** ⚠️ (needs SmolLM2 specifics)
- Business Logic: **0%** 🔴 (requires user input)

**Reason:** Technical stack is well-understood. Implementation can proceed once business specifications (definitions, rules, schema) are provided and SmolLM2 container details are confirmed.

