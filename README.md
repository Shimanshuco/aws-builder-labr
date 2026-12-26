# AWS Builder Lab: From Learning to Deployment

Node.js, Express and EJS app in an MVC layout, deployed to AWS Elastic Beanstalk.
By AWS SBG at Apex University.

## Run locally
Needs Node.js 26 LTS (24 LTS works as a fallback).

    npm ci
    npm start        # http://localhost:8080
    npm test

## Deploy
    npm run zip      # creates nodejs-app.zip
Upload the ZIP in Elastic Beanstalk. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Routes
| Route | Returns |
|---|---|
| `/` | Home page |
| `/status` | Version, Node.js, region, uptime |
| `/health` | `{"status":"healthy","application":"AWS Builder Lab"}` |

## Structure
    app.js            entry point
    src/config        environment settings
    src/models        data
    src/views         EJS templates
    src/controllers   request handling
    src/routes        URL mapping
    src/middleware    404 and error handling
    public            CSS and images
    scripts           ZIP packaging
    test              route tests
    docs              architecture, deployment, operations

## Docs
[Architecture](docs/ARCHITECTURE.md) · [Deployment](docs/DEPLOYMENT.md) · [Troubleshooting](docs/TROUBLESHOOTING.md) · [Security and cost](docs/SECURITY_AND_COST.md)
