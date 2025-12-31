/**
 * Database Module - Simple JSON file storage (Node 24 compatible)
 * Handles database operations using JSON file storage
 */

import { readFileSync, writeFileSync, existsSync } from 'fs';
import { config } from '../config/index.js';

let data = {
  assessments: [],
  results: []
};

let nextAssessmentId = 1;
let nextResultId = 1;

/**
 * Initialize database
 */
export async function initDatabase() {
  try {
    if (existsSync(config.database.path)) {
      const fileContent = readFileSync(config.database.path, 'utf8');
      const loaded = JSON.parse(fileContent);
      data = loaded;
      
      // Find next IDs
      if (data.assessments.length > 0) {
        nextAssessmentId = Math.max(...data.assessments.map(a => a.id || 0)) + 1;
      }
      if (data.results.length > 0) {
        nextResultId = Math.max(...data.results.map(r => r.id || 0)) + 1;
      }
      
      console.log(`✅ Database loaded: ${config.database.path}`);
    } else {
      // Initialize empty database
      data = { assessments: [], results: [] };
      saveDatabase();
      console.log(`✅ New database created: ${config.database.path}`);
    }
    
    console.log(`✅ Database initialized with ${data.assessments.length} assessments`);
    return data;
  } catch (error) {
    console.error('❌ Database initialization error:', error);
    throw error;
  }
}

/**
 * Save database to file
 */
function saveDatabase() {
  try {
    writeFileSync(config.database.path, JSON.stringify(data, null, 2), 'utf8');
  } catch (error) {
    console.error('❌ Error saving database:', error);
    throw error;
  }
}

/**
 * Get database instance
 */
export function getDatabase() {
  return {
    // Assessment operations
    createAssessment: (inputText, inputType) => {
      const assessment = {
        id: nextAssessmentId++,
        input_text: inputText,
        input_type: inputType,
        status: 'pending',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
      data.assessments.push(assessment);
      saveDatabase();
      return assessment;
    },
    
    getAssessment: (id) => {
      return data.assessments.find(a => a.id === id) || null;
    },
    
    updateAssessment: (id, updates) => {
      const assessment = data.assessments.find(a => a.id === id);
      if (assessment) {
        Object.assign(assessment, updates, { updated_at: new Date().toISOString() });
        saveDatabase();
        return assessment;
      }
      return null;
    },
    
    // Result operations
    createResult: (assessmentId, llmResponseJson) => {
      const result = {
        id: nextResultId++,
        assessment_id: assessmentId,
        llm_response_json: typeof llmResponseJson === 'string' 
          ? llmResponseJson 
          : JSON.stringify(llmResponseJson),
        created_at: new Date().toISOString()
      };
      data.results.push(result);
      saveDatabase();
      return result;
    },
    
    getResult: (assessmentId) => {
      return data.results.find(r => r.assessment_id === assessmentId) || null;
    },
    
    getResultById: (resultId) => {
      return data.results.find(r => r.id === resultId) || null;
    },
    
    // Combined operations
    getAssessmentWithResult: (assessmentId) => {
      const assessment = data.assessments.find(a => a.id === assessmentId);
      if (!assessment) return null;
      
      const result = data.results.find(r => r.assessment_id === assessmentId);
      return {
        assessment,
        result: result || null
      };
    }
  };
}

/**
 * Save database (public method)
 */
export function saveDatabaseToFile() {
  saveDatabase();
}

/**
 * Close database connection
 */
export function closeDatabase() {
  saveDatabase();
  console.log('✅ Database connection closed');
}
