# Secure Scalable Image Processing System on AWS

A production-grade cloud application demonstrating core AWS services working together.

## Architecture
```
User → ALB → EC2 (Auto Scaling) → S3 → Lambda → Processed Image
```

## AWS Services Used

| Service | Purpose |
|---|---|
| VPC | Private network with public/private subnets |
| EC2 | Node.js web servers in private subnets |
| Application Load Balancer | Distributes traffic, health checks |
| Auto Scaling Group | Scales 1→4 instances based on CPU |
| S3 | Private image storage with pre-signed URLs |
| Lambda | Serverless image processing on upload |
| IAM | Roles and policies — no hardcoded credentials |
| NAT Gateway | Private EC2 instances can reach internet |

## Features

- Users upload images via pre-signed URLs directly to S3 (never through EC2)
- Lambda automatically triggered on every S3 upload
- Thumbnail saved to processed/ folder automatically
- Load balanced across multiple EC2 instances
- Auto scales from 1 to 4 instances based on CPU load
- All EC2 instances in private subnets — not directly reachable from internet
- Zero hardcoded AWS credentials — all access via IAM roles

## Project Structure
```
aws-image-processing-system/
├── backend/
│   ├── app.js           # Express server, pre-signed URL generation
│   └── package.json
├── lambda/
│   └── index.mjs        # Image resizing Lambda function
├── scripts/
│   └── user-data.sh     # EC2 bootstrap script
├── frontend/
│   └── index.html       # Upload UI
└── docs/
    └── architecture.md  # Detailed setup guide
```

## Setup Instructions

See the full step-by-step guide in docs/architecture.md

## Skills Demonstrated

- AWS VPC design (public/private subnet architecture)
- EC2 Launch Templates and Auto Scaling
- Application Load Balancer configuration
- S3 security (private bucket + pre-signed URLs)
- Lambda event-driven architecture
- IAM roles and least-privilege access
- Node.js backend development
- Infrastructure automation via user data scripts

## Author

Satyam Raj
