# Product Specifications API - Architecture Diagrams

## Overview
This directory contains AWS architecture diagrams for the Product Specifications API project, generated based on the technical design specifications in `/specs/design.md`.

## Generated Diagrams

### 1. Basic Architecture (`product-specs-api-architecture.png`)
- **Purpose**: Simple overview of the core components
- **Components**: 
  - API Client → API Gateway → Lambda Function → DynamoDB
  - CloudWatch for monitoring
- **Layout**: Left-to-right flow showing basic request path

### 2. Detailed Architecture (`detailed-product-specs-api-architecture.png`)
- **Purpose**: More comprehensive view with logical groupings
- **Components**:
  - Client Layer: Web and Mobile clients
  - API Layer: API Gateway
  - Compute Layer: Lambda function
  - Data Layer: DynamoDB table
  - Infrastructure: CDK stack
  - Monitoring: CloudWatch and logs
- **Layout**: Left-to-right with clustered components

### 3. Complete System (`complete-product-specs-system.png`)
- **Purpose**: Full system view including security and deployment
- **Components**:
  - External clients (Web, Mobile)
  - API Gateway with REST endpoints
  - Lambda function with IAM role
  - DynamoDB table with proper security
  - Comprehensive monitoring (logs, metrics, alarms)
  - CDK infrastructure deployment
- **Layout**: Top-to-bottom hierarchical view

## Architecture Highlights

### Core Services
- **AWS API Gateway**: Provides REST API endpoints (`/api/products`, `/api/products/{id}`)
- **AWS Lambda**: Serverless compute running Node.js 18.x for API logic
- **Amazon DynamoDB**: NoSQL database storing product specifications
- **AWS CDK**: Infrastructure as Code for deployment

### Security Features
- IAM roles with least privilege access
- API Gateway request validation
- DynamoDB encryption at rest
- Proper CORS configuration

### Monitoring & Observability
- CloudWatch Logs for application logging
- CloudWatch Metrics for performance monitoring
- Structured error responses
- Request/response logging

### Data Model
- Primary Key: `product_id`
- Attributes: name, category, brand, specifications, timestamps
- Support for filtering by category and brand
- Standardized JSON response format

## Technical Implementation
- **Runtime**: Node.js 18.x
- **Database Operations**: Scan, GetItem, Query with filters
- **API Patterns**: RESTful endpoints with proper HTTP status codes
- **Error Handling**: Structured error responses with appropriate codes
- **Performance**: Connection reuse, minimal cold starts

## Deployment Strategy
All infrastructure is defined and deployed using AWS CDK (TypeScript), ensuring:
- Reproducible deployments
- Version-controlled infrastructure
- Proper resource tagging
- Automated rollback capabilities

Generated on: 2025-11-11T14:10:47.273-05:00
