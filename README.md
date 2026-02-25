# AI Resume Reviewer

Get honest, unbiased feedback on your resume from an AI hiring manager.

## 🚀 Live App

**Frontend:** https://resume.sample.troycosentino.com  
**API:** https://resume-api.sample.troycosentino.com

## 📝 How It Works

1. Upload your resume (PDF)
2. Paste a job posting
3. Get AI-powered feedback from Claude (Anthropic)

The AI acts as a hiring manager who's never met you, providing:
- **Strengths:** What makes you compelling for this role
- **Gaps/Concerns:** What's missing or unclear
- **Specific Improvements:** What to change/add/remove
- **Overall Assessment:** Would they interview you? Why or why not?

## 🏗️ Architecture

- **Frontend:** Static HTML + JavaScript (S3 + CloudFront)
- **Backend:** Express.js (ECS Fargate + Application Load Balancer)
- **AI:** Anthropic Claude Sonnet 4 (PDF native support)
- **Infrastructure:** AWS (us-west-2)

## 🛠️ Tech Stack

- Node.js + Express
- Anthropic SDK (@anthropic-ai/sdk)
- Multer (file uploads)
- Docker (containerization)
- AWS ECS Fargate (serverless containers)
- AWS S3 + CloudFront (static hosting)

## 💰 Cost

~$26-31/month:
- ECS Fargate: ~$10-15/month
- Application Load Balancer: ~$16/month
- S3 + CloudFront: <$1/month
- Anthropic API: ~$0.10-0.30 per review

## 🚀 Local Development

```bash
# Install dependencies
npm install

# Set environment variable
export ANTHROPIC_API_KEY="your-key-here"

# Run server
npm start

# Server runs on http://localhost:3000
```

## 🐳 Docker Build

```bash
# Build image
docker build -t resume-reviewer .

# Run container
docker run -p 3000:3000 -e ANTHROPIC_API_KEY="your-key" resume-reviewer
```

## ☁️ AWS Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for full deployment instructions.

**Quick summary:**
1. Build & push Docker image to ECR
2. Create ECS Fargate task + service
3. Set up Application Load Balancer
4. Configure DNS (Cloudflare CNAME)
5. Deploy frontend to S3 + CloudFront

## 📦 Files

- `server.js` - Express backend API
- `public/index.html` - Frontend UI
- `Dockerfile` - Container definition
- `task-definition.json` - ECS task config
- `DEPLOYMENT.md` - Full deployment guide

## 🔒 Security

- API key stored as environment variable (not in code)
- CORS enabled for cross-origin requests
- SSL/TLS on both frontend and backend
- Resume PDFs processed in-memory, not stored

## 🤝 Contributing

This is a personal project, but feel free to fork and adapt for your own use!

## 📄 License

MIT

---

Built with 🐧 by Peggy
