/**
 * Configuration module
 * Loads environment variables with sensible defaults
 */

export const config = {
  // Server configuration
  port: process.env.PORT || 3000,
  
  // LLM Configuration
  llm: {
    endpoint: process.env.LLM_ENDPOINT || 'http://localhost:12434',
    model: process.env.LLM_MODEL || 'ai/smollm2',
    apiPath: '/engines/llama.cpp/v1/chat/completions',
    timeout: parseInt(process.env.LLM_TIMEOUT || '60000', 10) // 60 seconds default
  },
  
  // Database configuration
  database: {
    path: process.env.DB_PATH || './risk-assessor.json'
  },
  
  // File upload configuration
  upload: {
    maxSize: parseInt(process.env.MAX_FILE_SIZE || '10485760', 10) // 10MB default
  }
};

// Full LLM URL
export const LLM_URL = `${config.llm.endpoint}${config.llm.apiPath}`;

