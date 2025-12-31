# Risk Assessor - Implementation Plan

**Approach:** Incremental development with 4 test-and-lock stop points  
**Strategy:** Build → Test → Lock → Proceed

---

## Stop Point 1: Core Infrastructure Setup ✅

### Goal
Establish foundation: Express server, database, basic routing, and project structure.

### What We Build
1. **Project Structure**
   - `package.json` with dependencies (express, better-sqlite3, axios, multer)
   - Folder structure: `/api`, `/db`, `/public`, `/config`
   - `.gitignore`, basic README

2. **Express Server**
   - Basic server setup on port 3000
   - Health check endpoint: `GET /health`
   - Error handling middleware
   - CORS setup (if needed)
   - Basic logging

3. **SQLite Database**
   - Initialize database file (`risk-assessor.db`)
   - Create tables:
     - `assessments` table (id, input_text, input_type, created_at, status)
     - `results` table (id, assessment_id, llm_response_json, created_at)
   - Database connection module

4. **Configuration**
   - Environment variables setup
   - LLM endpoint configuration (default: `http://localhost:12434`)

### Test Criteria (Must Pass Before Proceeding)
- ✅ Server starts without errors
- ✅ `GET /health` returns `{ status: "ok" }`
- ✅ Database file created
- ✅ Can insert test record into `assessments` table
- ✅ Can query test record from database
- ✅ All dependencies installed

### Lock Point
- Commit code
- Document any issues encountered
- Verify all tests pass

**Estimated Time:** 30-45 minutes

---

## Stop Point 2: File Upload & Input Handling ✅

### Goal
Accept text input (string or file) from API, store it, return assessment ID.

### What We Build
1. **File Upload Endpoint**
   - `POST /api/assess`
   - Accept: JSON body with `text` field OR multipart file upload
   - Use `multer` middleware for file handling
   - Support `.txt` files

2. **Input Processing**
   - Parse JSON body (text string)
   - Parse file upload (read file content)
   - Validate input (not empty, reasonable size limit)
   - Normalize text (trim whitespace)

3. **Database Storage**
   - Insert into `assessments` table:
     - `input_text` (the actual text content)
     - `input_type` ('string' or 'file')
     - `status` ('pending')
     - `created_at` (timestamp)
   - Return assessment ID

4. **Response Format**
   ```json
   {
     "success": true,
     "assessmentId": "uuid-or-integer",
     "message": "Assessment created"
   }
   ```

### Test Criteria (Must Pass Before Proceeding)
- ✅ `POST /api/assess` with JSON body `{ "text": "test text" }` works
- ✅ `POST /api/assess` with `.txt` file upload works
- ✅ Text stored correctly in database
- ✅ Assessment ID returned
- ✅ Error handling for empty/invalid input
- ✅ Can query assessment by ID from database

### Lock Point
- Commit code
- Test with various inputs (short text, long text, file)
- Verify database records are correct

**Estimated Time:** 45-60 minutes

---

## Stop Point 3: LLM Integration ✅

### Goal
Connect to SmolLM2, send text, receive JSON response, store results.

### What We Build
1. **LLM Service Module**
   - Axios client configured for Model Runner endpoint
   - Function to send text to LLM
   - Request format: OpenAI-compatible messages array
   - System prompt handling (placeholder - user will provide)
   - Timeout handling (30-60 seconds)

2. **LLM Communication**
   - `POST http://localhost:12434/engines/llama.cpp/v1/chat/completions`
   - Request body with `model: "ai/smollm2"`
   - Extract response from `choices[0].message.content`
   - Parse JSON response (flexible - accept any structure)

3. **Update Assessment Endpoint**
   - Modify `POST /api/assess` to:
     - Store input (from Stop Point 2)
     - Send to LLM
     - Store LLM response in `results` table
     - Update assessment `status` to 'completed'
     - Return assessment ID and status

4. **Error Handling**
   - LLM connection errors
   - Timeout handling
   - Invalid JSON response handling
   - Update status to 'error' if LLM fails

5. **Database Updates**
   - Store LLM response in `results` table
   - Link result to assessment via `assessment_id`
   - Store raw JSON (flexible schema)

### Test Criteria (Must Pass Before Proceeding)
- ✅ Can connect to SmolLM2 Model Runner (verify it's running)
- ✅ Can send text to LLM and receive response
- ✅ JSON response parsed correctly
- ✅ Response stored in database
- ✅ Assessment status updated to 'completed'
- ✅ Error handling works (if LLM unavailable)
- ✅ Can retrieve full assessment with result from database

### Lock Point
- Commit code
- Test with actual LLM (verify Model Runner is enabled)
- Verify JSON storage works correctly
- Document any LLM-specific issues

**Estimated Time:** 60-90 minutes

---

## Stop Point 4: Frontend UI & Results Display ✅

### Goal
Complete end-to-end: UI for upload, API for retrieval, display results.

### What We Build
1. **Results Retrieval Endpoint**
   - `GET /api/results/:id`
   - Query database for assessment and result
   - Return: input text, LLM response JSON, status, timestamps
   - Error handling for not found

2. **Frontend UI (MJS - Vanilla JavaScript)**
   - `public/index.html` - Simple HTML page
   - File upload form
   - Text input field (alternative to file)
   - Submit button
   - Results display area

3. **Frontend JavaScript**
   - Handle form submission (file or text)
   - POST to `/api/assess`
   - Show loading state
   - Poll or wait for completion
   - GET `/api/results/:id` to retrieve results
   - Display JSON response (formatted)
   - Error display

4. **Express Static File Serving**
   - Serve `public/` directory
   - Root route serves `index.html`

5. **Complete Data Flow**
   ```
   User → UI Form → POST /api/assess → Store Input → 
   Send to LLM → Store Result → Return ID → 
   UI Polls/Retrieves → GET /api/results/:id → Display
   ```

### Test Criteria (Must Pass Before Proceeding)
- ✅ Can access UI at `http://localhost:3000`
- ✅ Can upload file through UI
- ✅ Can enter text through UI
- ✅ Form submission works
- ✅ Results displayed correctly
- ✅ JSON formatted nicely in UI
- ✅ Error messages shown if something fails
- ✅ Full end-to-end flow works: Upload → Process → Display

### Lock Point
- Commit code
- Full system test with real data
- Verify all components work together
- Document final system

**Estimated Time:** 60-90 minutes

---

## Summary

### Total Estimated Time: 3.5 - 4.5 hours

### Dependencies Between Stop Points
- Stop Point 1 → Required for all others
- Stop Point 2 → Required for Stop Point 3
- Stop Point 3 → Required for Stop Point 4
- Stop Point 4 → Final integration

### Testing Strategy
- Each stop point has specific test criteria
- Must pass all tests before proceeding
- Lock point = commit + verify
- Can rollback to previous stop point if issues arise

### Risk Mitigation
- Stop Point 1: Foundation - if this fails, nothing works
- Stop Point 2: Input handling - critical for user experience
- Stop Point 3: LLM integration - most complex, highest risk
- Stop Point 4: UI polish - can be refined after core works

---

## Ready to Begin?

**Next Step:** Start with Stop Point 1 - Core Infrastructure Setup

Confirm if you'd like me to proceed with Stop Point 1, or if you'd like any adjustments to this plan.

