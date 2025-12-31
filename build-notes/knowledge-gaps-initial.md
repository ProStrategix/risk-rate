# Knowledge Gaps Analysis - Risk Assessor Project

## Initial Knowledge Gaps Assessment

### 1. Docker Model Runner with SmolLM2
**Synopsis:** Need to understand how to:
- Set up and run SmolLM2 in a Docker container
- Configure Docker Model Runner to serve the LLM
- Expose the LLM via API endpoint for the Express server to communicate with
- Handle requests/responses between Express API and the LLM container
- Understand the API interface/format for sending text and receiving JSON responses

**Degree of Impairment / Risk:** **HIGH** - This is a core component. Without understanding how to set up and interface with the LLM container, the system cannot function.

---

### 2. LLM Prompt Engineering & Output Structure
**Synopsis:** Need to understand:
- How to structure prompts for SmolLM2 to:
  - Parse text based on definitions (definitions not yet provided)
  - Check for rule violations (5-6 rules not yet provided)
  - Count instances by definition
  - Count rule breaks
  - List all findings with confidence/alpha scores
- Expected JSON output schema/structure
- How to ensure consistent JSON formatting from the LLM
- Handling 100-500 word instances per finding

**Degree of Impairment / Risk:** **HIGH** - Critical for the LLM to produce the correct output format. The entire system depends on receiving properly structured JSON.

---

### 3. Express.js API Architecture
**Synopsis:** Need to understand:
- Express server setup and routing
- Handling file uploads (both string and .txt files)
- HTTP methods (PUT, POST, GET) implementation
- Middleware for parsing request bodies
- Error handling and logging
- Communication with Docker container (HTTP client setup)
- Streaming JSON responses if needed
- Database integration patterns

**Degree of Impairment / Risk:** **MEDIUM** - Express.js is well-documented, but specific integration patterns with Docker containers and database need clarification.

---

### 4. Database Selection & CRUD Operations
**Synopsis:** Need to understand:
- SQLite setup and integration with Node.js
- Database schema design for storing LLM output
- CRUD operations implementation
- Query patterns for Phase 2 retrieval
- Data persistence best practices
- Migration/backup considerations

**Degree of Impairment / Risk:** **LOW-MEDIUM** - SQLite is straightforward, but schema design depends on the LLM output structure which is still unknown.

---

### 5. Frontend Implementation (MJS or React)
**Synopsis:** Need to understand:
- Choice between MJS (vanilla JavaScript modules) vs React
- File upload component implementation
- HTTP client setup (fetch/axios)
- JSON parsing and display
- UI/UX for displaying risk assessment results
- Integration with Express API endpoints

**Degree of Impairment / Risk:** **LOW** - Both technologies are well-documented. The choice depends on complexity requirements.

---

### 6. System Integration & Data Flow
**Synopsis:** Need to understand:
- Complete data flow: UI → API → LLM → API → Database → UI
- Error handling across components
- Timeout handling for LLM processing
- Response streaming vs batch processing
- Authentication/security considerations (if needed)

**Degree of Impairment / Risk:** **MEDIUM** - Integration patterns need to be designed, but individual components are manageable.

---

### 7. Missing Specifications
**Synopsis:** Critical information not yet provided:
- Definitions for parsing (what are we looking for?)
- 5-6 rules for violation checking (what rules?)
- Expected JSON schema/structure
- Confidence/alpha calculation methodology
- Performance requirements
- Deployment environment details

**Degree of Impairment / Risk:** **CRITICAL** - Cannot proceed with LLM implementation without these specifications.

---

## Summary

**Total Gaps Identified:** 7
**High/Critical Risk:** 3 gaps
**Medium Risk:** 2 gaps  
**Low Risk:** 2 gaps

**Next Steps:** Use available MCP resources (Docker, SQLite, Context7, Node.js documentation) to fill technical implementation gaps. Business logic gaps (definitions, rules) require user input.

