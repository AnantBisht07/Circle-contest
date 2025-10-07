import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import verifyMemberHandler from './verify-member.js';
import getMemberDataHandler from './get-member-data.js';
import getMemberSpacesHandler from './get-member-spaces.js';

// Get directory name in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables from parent directory
dotenv.config({ path: path.resolve(__dirname, '../.env') });
dotenv.config({ path: path.resolve(__dirname, '../.env.local') });

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Verify member endpoint
app.post('/api/verify-member', (req, res) => {
  verifyMemberHandler(req, res);
});

// Get member data endpoint (proxy to Circle.so to avoid CORS)
app.get('/api/member-data', (req, res) => {
  getMemberDataHandler(req, res);
});

// Get member spaces (courses) endpoint
app.get('/api/member-spaces', (req, res) => {
  getMemberSpacesHandler(req, res);
});

// Start server
app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`Circle API Token: ${process.env.CIRCLE_API_TOKEN ? '✓ Loaded' : '✗ Missing'}`);
  console.log(`Circle API URL: ${process.env.VITE_CIRCLE_API_URL || 'Using default'}`);
});
