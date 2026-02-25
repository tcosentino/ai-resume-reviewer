# Resume Reviewer - AWS Deployment Summary

## Deployment Complete ✅

**Date:** February 25, 2026 00:30 PST

### Live Endpoints
- **Frontend:** https://resume.sample.troycosentino.com/
- **API:** https://resume-api.sample.troycosentino.com/

### Infrastructure Overview

#### Backend (ECS Fargate)
- **ECR Repository:** `541894706864.dkr.ecr.us-west-2.amazonaws.com/resume-reviewer:latest`
- **ECS Cluster:** `resume-reviewer`
- **ECS Service:** `resume-reviewer-service` (1 task running)
- **Task Definition:** `resume-reviewer:1`
  - CPU: 256
  - Memory: 512MB
  - Container Port: 3000
  - Environment Variables: `ANTHROPIC_API_KEY`, `PORT`
  - CloudWatch Logs: `/ecs/resume-reviewer`

#### Application Load Balancer
- **Name:** `resume-reviewer-alb`
- **DNS:** `resume-reviewer-alb-1952134281.us-west-2.elb.amazonaws.com`
- **Target Group:** `resume-reviewer-tg` (port 3000, health check on `/`)
- **Listeners:**
  - HTTP (80) → Forward to target group
  - HTTPS (443) → Forward to target group
- **SSL Certificate:** `arn:aws:acm:us-west-2:541894706864:certificate/6dd55daf-64b4-4117-a5bb-ad90f73b59e5`
  - Domain: `*.sample.troycosentino.com`

#### Security Groups
- **ALB Security Group:** `sg-087b859bee60153c7`
  - Inbound: 80, 443 from 0.0.0.0/0
- **ECS Security Group:** `sg-09dd1074cd3f379c2`
  - Inbound: 3000 from ALB security group

#### Frontend (S3 + CloudFront)
- **S3 Bucket:** `resume-sample-troycosentino`
- **CloudFront Distribution:** `E3328W0O6RHN8Y`
- **Domain:** `di4eeehdgxa6b.cloudfront.net`
- **SSL Certificate:** `arn:aws:acm:us-east-1:541894706864:certificate/ad985856-3f4a-42c5-bcf0-92b5b3f84027`

#### DNS (Cloudflare)
- **resume-api.sample.troycosentino.com** → CNAME to ALB
- **resume.sample.troycosentino.com** → CNAME to CloudFront (existing)

### Architecture
```
User
  ↓
CloudFront (resume.sample.troycosentino.com)
  ↓
S3 Bucket (resume-sample-troycosentino)
  ↓ (API calls)
ALB (resume-api.sample.troycosentino.com:443)
  ↓
ECS Service (Fargate)
  ↓
Docker Container (Node.js/Express)
  ↓
Anthropic API (Claude Sonnet 4)
```

### Cost Estimates
- **ECS Fargate:** ~$10-15/month (0.25 vCPU, 0.5GB RAM, 24/7)
- **ALB:** ~$16/month + data transfer
- **CloudFront:** Minimal (low traffic)
- **S3:** Minimal (static files only)
- **Total:** ~$26-31/month

### Deployment Process
1. ✅ Built Docker image from Dockerfile
2. ✅ Pushed to ECR (us-west-2)
3. ✅ Created ECS Fargate cluster and task definition
4. ✅ Created Application Load Balancer with HTTPS
5. ✅ Configured security groups (80/443 allowed)
6. ✅ Added Cloudflare CNAME for resume-api.sample.troycosentino.com
7. ✅ Updated frontend to call new API endpoint
8. ✅ Deployed frontend to S3 + CloudFront

### Testing
- ✅ API endpoint responds with 200: `https://resume-api.sample.troycosentino.com/`
- ✅ Frontend loads successfully: `https://resume.sample.troycosentino.com/`
- ✅ CORS configured for cross-origin requests
- ✅ SSL/TLS working on both endpoints

### Next Steps
- Monitor CloudWatch logs for any issues
- Set up CloudWatch alarms for task health
- Consider adding auto-scaling if traffic increases
- Review costs after 30 days

### Rollback Plan
If issues arise:
1. Update ECS service desired count to 0
2. Fix issues locally and rebuild Docker image
3. Push new image to ECR
4. Update ECS service to use new task definition
5. Scale service back to 1

### Support
- **CloudWatch Logs:** `/ecs/resume-reviewer`
- **ECS Console:** https://us-west-2.console.aws.amazon.com/ecs/v2/clusters/resume-reviewer
- **ALB Console:** https://us-west-2.console.aws.amazon.com/ec2/home#LoadBalancers

---
**Deployed by:** Peggy (Subagent)  
**Repository:** https://github.com/tcosentino/peggy/tree/main/resume-reviewer
