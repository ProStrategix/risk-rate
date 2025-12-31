/**
 * File Upload Middleware using Busboy (modern, maintained)
 * Handles multipart/form-data file uploads
 */

import busboy from 'busboy';
import { config } from '../config/index.js';

/**
 * Parse multipart/form-data request
 * Supports both file upload and text field
 */
export function parseMultipart(req, res, next) {
  // Only parse multipart requests
  if (!req.headers['content-type']?.includes('multipart/form-data')) {
    return next();
  }

  const bb = busboy({ 
    headers: req.headers,
    limits: {
      fileSize: config.upload.maxSize
    }
  });

  const fields = {};
  let fileContent = null;
  let fileName = null;

  // Handle file field
  bb.on('file', (name, file, info) => {
    const { filename, encoding, mimeType } = info;
    fileName = filename;
    
    // Only accept .txt files
    if (!filename.endsWith('.txt') && mimeType !== 'text/plain') {
      file.resume(); // Drain the file stream
      return res.status(400).json({
        error: 'Only .txt files are supported',
        status: 'error'
      });
    }

    const chunks = [];
    file.on('data', (chunk) => {
      chunks.push(chunk);
    });

    file.on('end', () => {
      fileContent = Buffer.concat(chunks).toString('utf8');
    });
  });

  // Handle regular fields
  bb.on('field', (name, value) => {
    fields[name] = value;
  });

  // Handle errors
  bb.on('error', (err) => {
    return res.status(400).json({
      error: 'File upload error: ' + err.message,
      status: 'error'
    });
  });

  // When parsing is complete
  bb.on('finish', () => {
    // Attach parsed data to request
    req.body = fields;
    if (fileContent) {
      req.body.text = fileContent;
      req.body.fileName = fileName;
      req.body.inputType = 'file';
    }
    next();
  });

  req.pipe(bb);
}

/**
 * Middleware to handle both JSON and multipart requests
 */
export function handleInput(req, res, next) {
  const contentType = req.headers['content-type'] || '';

  if (contentType.includes('multipart/form-data')) {
    // Use busboy for file uploads
    parseMultipart(req, res, next);
  } else if (contentType.includes('application/json')) {
    // JSON body already parsed by express.json()
    if (req.body.text) {
      req.body.inputType = 'string';
    }
    next();
  } else {
    // Plain text
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      req.body = { text: body, inputType: 'string' };
      next();
    });
  }
}

