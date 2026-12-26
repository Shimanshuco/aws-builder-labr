# Troubleshooting

| Problem | Check |
|---|---|
| Environment creation fails | Events, IAM roles, quotas |
| Deployment fails | `/var/log/eb-engine.log`, files at ZIP root |
| App does not start | `npm start` script, `/var/log/nodejs/`, Node version |
| HTTP 502 / 503 | App process, port, NGINX and app logs |
| Site unreachable | Health, security group, network |
| Page has no styling | `public/` is missing from the ZIP |

Order: events, deployment logs, app logs, fix, redeploy, verify.
