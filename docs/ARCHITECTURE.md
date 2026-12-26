# Architecture

## Lab deployment (single instance)
```mermaid
flowchart LR
  Dev[Developer laptop] -->|ZIP upload| EB[Elastic Beanstalk]
  EB -->|provisions| EC2
  User -->|HTTP 80| N[NGINX on EC2]
  subgraph EC2[Amazon EC2, Amazon Linux 2023]
    N -->|8080| App[Node.js app]
  end
  IAM[IAM roles] --> EB
  IAM --> EC2
  EC2 --> CW[Health, logs, CloudWatch]
```

## MVC request flow
```mermaid
flowchart LR
  Request --> Route --> Controller --> Model --> Controller
  Controller --> View[EJS view] --> Response
```
- **Model** (`src/models`): returns data. There is no database in this lab.
- **View** (`src/views`): EJS templates, rendered on the server.
- **Controller** (`src/controllers`): connects models to views or JSON.

## Stack
Node.js 26 LTS, Express, EJS, Amazon Linux 2023, NGINX, Elastic Beanstalk, Mumbai (`ap-south-1`).

## Production direction
```mermaid
flowchart LR
  Users --> R53[Route 53] --> ALB[Load Balancer, HTTPS with ACM]
  ALB --> ASG[EC2 Auto Scaling across AZs] --> RDS[(Amazon RDS)]
  ASG --> CW[CloudWatch]
```
Also add CI/CD (GitHub Actions with IAM OIDC), managed secrets and separate dev, staging and production environments.
