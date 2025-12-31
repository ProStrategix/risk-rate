/**
 * API Routes
 * Handles all API endpoints
 */

import express from 'express';
import { handleInput } from './upload.js';
import { getDatabase } from '../db/database.js';

const router = express.Router();

/**
 * POST /api/assess
 * Accepts text input via JSON body or file upload
 * Creates assessment record and returns assessment ID
 */
router.post('/assess', handleInput, async (req, res, next) => {
  try {
    // Extract text from request body (set by handleInput middleware)
    const text = req.body?.text;
    const inputType = req.body?.inputType || 'string';

    // Validate input
    if (!text || typeof text !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'Text input is required. Provide "text" field in JSON body or upload a .txt file.',
        status: 'error'
      });
    }

    // Trim and validate text is not empty after trimming
    const trimmedText = text.trim();
    if (trimmedText.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Text input cannot be empty.',
        status: 'error'
      });
    }

    // Validate reasonable size limit (10MB = ~10 million characters)
    if (trimmedText.length > 10000000) {
      return res.status(400).json({
        success: false,
        error: 'Text input exceeds maximum size of 10MB.',
        status: 'error'
      });
    }

    // Create assessment in database
    const db = getDatabase();
    const assessment = db.createAssessment(trimmedText, inputType);

    // Return success response with assessment ID
    res.status(201).json({
      success: true,
      assessmentId: assessment.id,
      message: 'Assessment created successfully',
      status: assessment.status,
      createdAt: assessment.created_at
    });

  } catch (error) {
    console.error('Error creating assessment:', error);
    next(error); // Pass to error handling middleware
  }
});

export default router;

