# AWS Cost Analysis: Product Specifications API

## Executive Summary

This document provides a comprehensive cost analysis for the Product Specifications API, a serverless REST API built on AWS using Lambda, API Gateway, and DynamoDB. The analysis includes multiple usage scenarios and detailed cost breakdowns for each AWS service.

**Architecture Overview:**
- **AWS Lambda**: Serverless compute for API logic (Node.js 18.x)
- **Amazon API Gateway**: REST API endpoints
- **Amazon DynamoDB**: NoSQL database for product data storage
- **AWS CDK**: Infrastructure as Code deployment

## Pricing Model Assumptions

### General Assumptions
- **Region**: US East (N. Virginia) - us-east-1
- **Pricing Model**: ON DEMAND pricing for all services
- **Currency**: USD
- **Analysis Date**: November 11, 2025
- **Lambda Memory**: 512 MB (0.5 GB)
- **Average Lambda Execution Time**: 200ms per request
- **DynamoDB Table**: Single table design with provisioned capacity
- **API Endpoints**: 2 endpoints (GET /api/products, GET /api/products/{id})

### Usage Scenarios
Three usage scenarios are analyzed to provide comprehensive cost estimates:

1. **Low Usage**: Development/Testing environment
2. **Medium Usage**: Small to medium production workload
3. **High Usage**: Large-scale production environment

## Service-by-Service Cost Analysis

### 1. AWS Lambda

**Unit Pricing:**
- **Requests**: $0.0000002 per request
- **Compute (GB-Second)**: 
  - Tier 1 (0-6B GB-seconds): $0.0000166667 per GB-second
  - Tier 2 (6B-15B GB-seconds): $0.0000150000 per GB-second
  - Tier 3 (15B+ GB-seconds): $0.0000133334 per GB-second

**Free Tier Benefits:**
- 1M requests per month (first 12 months)
- 400,000 GB-seconds per month (first 12 months)

#### Cost Calculations:

**Low Usage Scenario (1,000 requests/month):**
- Requests: 1,000 × $0.0000002 = $0.0002
- Compute: 1,000 × 0.2s × 0.5GB = 100 GB-seconds × $0.0000166667 = $0.0017
- **Total Lambda Cost: $0.00** (covered by free tier)

**Medium Usage Scenario (50,000 requests/month):**
- Requests: 50,000 × $0.0000002 = $0.01
- Compute: 50,000 × 0.2s × 0.5GB = 5,000 GB-seconds × $0.0000166667 = $0.083
- **Total Lambda Cost: $0.00** (covered by free tier)

**High Usage Scenario (1,000,000 requests/month):**
- Requests: 1,000,000 × $0.0000002 = $0.20
- Compute: 1,000,000 × 0.2s × 0.5GB = 100,000 GB-seconds × $0.0000166667 = $1.67
- **Total Lambda Cost: $1.87**

### 2. Amazon API Gateway

**Unit Pricing (Tiered):**
- First 333M requests/month: $0.0000035 per request
- Next 667M requests/month: $0.0000028 per request
- Next 19B requests/month: $0.0000238 per request
- Over 20B requests/month: $0.0000151 per request

#### Cost Calculations:

**Low Usage Scenario (1,000 requests/month):**
- 1,000 × $0.0000035 = $0.0035
- **Total API Gateway Cost: $0.004**

**Medium Usage Scenario (50,000 requests/month):**
- 50,000 × $0.0000035 = $0.175
- **Total API Gateway Cost: $0.18**

**High Usage Scenario (1,000,000 requests/month):**
- 1,000,000 × $0.0000035 = $3.50
- **Total API Gateway Cost: $3.50**

### 3. Amazon DynamoDB

**Unit Pricing:**
- **Read Capacity**: $0.00013 per RCU-hour (beyond 25 RCU free tier)
- **Write Capacity**: $0.00065 per WCU-hour (beyond 25 WCU free tier)
- **Storage**: $0.25 per GB-month (beyond 25 GB free tier)

**Free Tier Benefits:**
- 25 RCU-hours per month
- 25 WCU-hours per month
- 25 GB storage per month

**Capacity Planning Assumptions:**
- Read-heavy workload (80% reads, 20% writes)
- Average item size: 2KB
- Consistent reads for product lookups

#### Cost Calculations:

**Low Usage Scenario:**
- **Read Capacity**: 5 RCU × 744 hours = 3,720 RCU-hours
- **Write Capacity**: 2 WCU × 744 hours = 1,488 WCU-hours
- **Storage**: 1 GB
- **Total DynamoDB Cost: $0.00** (covered by free tier)

**Medium Usage Scenario:**
- **Read Capacity**: 10 RCU × 744 hours = 7,440 RCU-hours
  - Billable: (7,440 - 18,600) = $0.00 (still within free tier)
- **Write Capacity**: 5 WCU × 744 hours = 3,720 WCU-hours
  - Billable: (3,720 - 18,600) = $0.00 (still within free tier)
- **Storage**: 5 GB
  - Billable: $0.00 (within free tier)
- **Total DynamoDB Cost: $0.00**

**High Usage Scenario:**
- **Read Capacity**: 50 RCU × 744 hours = 37,200 RCU-hours
  - Billable: (37,200 - 18,600) × $0.00013 = $2.42
- **Write Capacity**: 15 WCU × 744 hours = 11,160 WCU-hours
  - Billable: (11,160 - 18,600) = $0.00 (still within free tier)
- **Storage**: 50 GB
  - Billable: (50 - 25) × $0.25 = $6.25
- **Total DynamoDB Cost: $8.67**

## Total Monthly Cost Summary

| Scenario | Lambda | API Gateway | DynamoDB | **Total** |
|----------|--------|-------------|----------|-----------|
| **Low Usage** | $0.00 | $0.004 | $0.00 | **$0.004** |
| **Medium Usage** | $0.00 | $0.18 | $0.00 | **$0.18** |
| **High Usage** | $1.87 | $3.50 | $8.67 | **$14.04** |

## Annual Cost Projections

| Scenario | Monthly Cost | Annual Cost |
|----------|--------------|-------------|
| **Low Usage** | $0.004 | $0.05 |
| **Medium Usage** | $0.18 | $2.16 |
| **High Usage** | $14.04 | $168.48 |

## Cost Optimization Recommendations

### Immediate Optimizations

1. **Lambda Memory Optimization**
   - Monitor actual memory usage and adjust from 512MB if needed
   - Consider using AWS Lambda Power Tuning tool for optimal price/performance

2. **DynamoDB Capacity Planning**
   - Start with on-demand billing for unpredictable workloads
   - Switch to provisioned capacity when usage patterns stabilize
   - Implement auto-scaling for provisioned capacity

3. **API Gateway Caching**
   - Enable caching for frequently accessed product data
   - Reduce Lambda invocations and DynamoDB reads
   - Cache TTL: 300-900 seconds for product specifications

### Long-term Optimizations

1. **Reserved Capacity (DynamoDB)**
   - Consider reserved capacity for predictable workloads
   - Up to 76% savings compared to on-demand pricing

2. **Lambda Provisioned Concurrency**
   - Only for high-traffic scenarios with strict latency requirements
   - Evaluate cost vs. cold start performance benefits

3. **Data Archiving Strategy**
   - Implement lifecycle policies for old product data
   - Use DynamoDB TTL for automatic data expiration

## Cost Monitoring and Alerts

### Recommended CloudWatch Alarms

1. **Monthly Cost Threshold Alerts**
   - Low Usage: Alert at $1.00
   - Medium Usage: Alert at $5.00
   - High Usage: Alert at $20.00

2. **Service-Specific Alerts**
   - Lambda: Invocation count > expected threshold
   - API Gateway: Request count > expected threshold
   - DynamoDB: Consumed capacity > 80% of provisioned

### Cost Allocation Tags

Implement consistent tagging strategy:
- **Environment**: dev/staging/prod
- **Application**: product-specifications-api
- **Owner**: development-team
- **CostCenter**: engineering

## Exclusions and Limitations

### Not Included in Analysis

1. **Data Transfer Costs**
   - Minimal for API responses under 1MB
   - Estimated impact: <$0.01/month for typical usage

2. **CloudWatch Logs and Monitoring**
   - Lambda function logs
   - API Gateway access logs
   - Estimated impact: $0.50-$2.00/month

3. **Development and Deployment Costs**
   - CDK deployment resources
   - Development environment costs
   - CI/CD pipeline costs

4. **Additional AWS Services**
   - Route 53 (if custom domain used)
   - Certificate Manager (free for AWS resources)
   - WAF (if security requirements mandate)

### Pricing Volatility Considerations

- AWS pricing subject to change with 30-day notice
- Free tier benefits expire after 12 months for new AWS accounts
- Regional pricing variations not analyzed
- Spot pricing not applicable to serverless services

## Conclusion

The Product Specifications API demonstrates excellent cost efficiency for serverless architecture:

- **Development Phase**: Virtually free due to AWS Free Tier
- **Production Ready**: Scales cost-effectively with usage
- **Enterprise Scale**: Predictable costs with optimization opportunities

The serverless approach provides automatic scaling, high availability, and pay-per-use pricing that aligns costs directly with business value and usage patterns.

---

**Report Generated**: November 11, 2025  
**Pricing Data Source**: AWS Pricing API  
**Analysis Scope**: US East (N. Virginia) region, ON DEMAND pricing model
