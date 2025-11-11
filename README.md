# Product Specifications API

A serverless AWS solution for exposing product specifications through a REST API. Built with AWS CDK, API Gateway, Lambda, and DynamoDB.

## Architecture

The system provides access to product data stored in DynamoDB with flexible JSON schema support:

- **AWS API Gateway**: REST API with CORS enabled
- **AWS Lambda**: Node.js 22.x runtime for API logic  
- **Amazon DynamoDB**: NoSQL database with provisioned capacity
- **AWS CDK**: Infrastructure as Code deployment

## Project Structure

```
├── README.md                    # This file
├── PROJECT_SUMMARY.md          # Detailed project summary
├── task-description.md         # Original task requirements
├── jira-stories-summary.md     # Development stories breakdown
├── cdk-app/                    # AWS CDK application
│   ├── app.ts                  # CDK app entry point
│   ├── lib/                    # CDK stack definitions
│   ├── src/                    # Lambda function source
│   └── package.json            # Dependencies
├── specs/                      # Technical specifications
│   ├── requirements.md         # System requirements
│   ├── design.md              # Architecture design
│   └── tasks.md               # Implementation tasks
├── generated-diagrams/         # Architecture diagrams
├── pricing/                    # Cost analysis
└── qr-code/                   # Project QR code
```

## Quick Start

### Prerequisites
- AWS CLI configured
- Node.js 18+ installed
- AWS CDK CLI installed

### Deployment

1. Navigate to the CDK app directory:
```bash
cd cdk-app
```

2. Install dependencies:
```bash
npm install
```

3. Deploy the stack:
```bash
cdk deploy
```

### API Usage

The API provides endpoints for managing product specifications:

- `GET /products` - List all products
- `GET /products/{id}` - Get specific product
- `POST /products` - Create new product
- `PUT /products/{id}` - Update product
- `DELETE /products/{id}` - Delete product

## Documentation

- [Project Summary](PROJECT_SUMMARY.md) - Complete project overview
- [Technical Specifications](specs/) - Detailed system specs
- [Architecture Diagrams](generated-diagrams/) - Visual system design
- [Cost Analysis](pricing/) - AWS pricing breakdown

## Development

The project includes comprehensive development artifacts:
- CDK infrastructure code
- Lambda function implementation
- API specifications
- Cost analysis
- Architecture diagrams

Generated on: 2025-11-11
