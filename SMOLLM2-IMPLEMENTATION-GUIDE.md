# SmolLM2 Implementation Guide

**Status:** ✅ Ready for Implementation  
**Last Updated:** After receiving SmolLM2 connection details

---

## Quick Setup Commands

### 1. Pull SmolLM2 Model
```bash
docker model pull ai/smollm2
```

Or for specific quantization:
```bash
docker model pull ai/smollm2:360M-Q4_K_M
```

### 2. Enable Docker Model Runner
```bash
docker desktop enable model-runner --tcp 12434
```

**Note:** This exposes the Model Runner API on port 12434. If using Docker Desktop, Model Runner is built-in.

---

## API Endpoint Details

### Endpoint
```
POST http://localhost:12434/engines/llama.cpp/v1/chat/completions
```

### Headers
```
Content-Type: application/json
```

### Request Body Format
```json
{
  "model": "ai/smollm2",
  "messages": [
    {
      "role": "system",
      "content": "System instructions or context (user will provide)"
    },
    {
      "role": "user",
      "content": "Text input from UI (raw text or file content)"
    }
  ]
}
```

### Response Format (OpenAI-Compatible)
```json
{
  "id": "chatcmpl-...",
  "object": "chat.completion",
  "created": 1234567890,
  "choices": [
    {
      "index": 0,
      "message": {
        "role": "assistant",
        "content": "JSON response from LLM (user-defined structure)"
      },
      "finish_reason": "stop"
    }
  ],
  "usage": {
    "prompt_tokens": 100,
    "completion_tokens": 200,
    "total_tokens": 300
  }
}
```

---

## Implementation Notes

### Key Points:
1. **OpenAI-Compatible API** - Uses standard OpenAI Chat Completions format
2. **Messages Array** - System message for instructions, user message for input text
3. **Flexible Response** - LLM returns JSON in `choices[0].message.content`
4. **Port**: `12434` (default, can be changed)
5. **No Container Image Needed** - Model is managed by Docker Model Runner

### Express.js Integration Example

```javascript
const axios = require('axios');

const LLM_ENDPOINT = 'http://localhost:12434/engines/llama.cpp/v1/chat/completions';
const MODEL_NAME = 'ai/smollm2';

async function sendToLLM(userText, systemPrompt) {
  try {
    const response = await axios.post(LLM_ENDPOINT, {
      model: MODEL_NAME,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userText }
      ]
    });
    
    // Extract JSON from response
    const llmResponse = response.data.choices[0].message.content;
    
    // Parse JSON (user will provide the structure)
    return JSON.parse(llmResponse);
  } catch (error) {
    console.error('LLM Error:', error);
    throw error;
  }
}
```

### Error Handling
- Check if Model Runner is enabled: `docker desktop enable model-runner --tcp 12434`
- Verify model is pulled: `docker model ls`
- Test connection: `curl http://localhost:12434/engines/llama.cpp/v1/chat/completions`
- Handle timeout errors (LLM may take time to process)
- Validate JSON response before storing in database

---

## Data Flow

```
1. UI → POST /api/assess (with text/file)
2. API → Parse input (string or file content)
3. API → POST to SmolLM2 (http://localhost:12434/engines/llama.cpp/v1/chat/completions)
4. SmolLM2 → Returns OpenAI-compatible JSON
5. API → Extract content from response.data.choices[0].message.content
6. API → Parse JSON (user-defined structure)
7. API → Store in SQLite (flexible JSON column)
8. API → Return assessment ID to UI
9. UI → GET /api/results/:id → Display results
```

---

## References

- Docker Model Runner: https://www.docker.com/blog/how-to-build-run-and-package-ai-models-locally-with-docker-model-runner/
- Docker Model Runner Quickstart: https://www.docker.com/blog/run-llms-locally/
- Official Docs: https://docs.docker.com/ai/model-runner/get-started/

---

## Next Steps

1. ✅ Verify Model Runner is enabled
2. ✅ Test API connection
3. ✅ Implement Express endpoint for LLM communication
4. ✅ Add error handling and timeout management
5. ✅ Store responses in SQLite with flexible JSON schema

**Status:** Ready to implement! 🚀

