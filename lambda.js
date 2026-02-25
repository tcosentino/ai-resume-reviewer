const serverless = require('serverless-http');
const express = require('express');
const Anthropic = require('@anthropic-ai/sdk');
const multer = require('multer');
const cors = require('cors');
const fs = require('fs');

const app = express();
const upload = multer({ dest: '/tmp/' });

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY
});

app.post('/api/review', upload.single('resume'), async (req, res) => {
  try {
    const { jobPosting } = req.body;
    const resumePath = req.file.path;

    // Read PDF as base64
    const pdfBuffer = fs.readFileSync(resumePath);
    const base64PDF = pdfBuffer.toString('base64');

    const prompt = `You are a hiring manager reviewing a resume for a specific job posting.

**Job Posting:**
${jobPosting}

**Your Task:**
Review the attached resume as if you're the hiring manager. You don't know this candidate - give honest, constructive feedback on:

1. **Strengths**: What makes this candidate compelling for this specific role?
2. **Gaps/Concerns**: What's missing or unclear that would make you hesitate?
3. **Specific Improvements**: What should they change/add/remove to be more competitive?
4. **Overall Assessment**: Would you interview? Why or why not?

Be direct and constructive. Focus on how well the resume matches THIS specific role.`;

    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4096,
      messages: [{
        role: 'user',
        content: [
          {
            type: 'document',
            source: {
              type: 'base64',
              media_type: 'application/pdf',
              data: base64PDF
            }
          },
          {
            type: 'text',
            text: prompt
          }
        ]
      }]
    });

    // Clean up uploaded file
    fs.unlinkSync(resumePath);

    res.json({ review: message.content[0].text });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

module.exports.handler = serverless(app);
