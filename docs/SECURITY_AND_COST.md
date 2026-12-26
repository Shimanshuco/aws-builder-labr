# Security and cost

## Security
- Least privilege and MFA.
- Never commit keys or passwords. Keep `.env` out of Git and the ZIP.
- Store secrets in Secrets Manager or Parameter Store.
- The lab uses HTTP only. Do not collect personal data or logins on it.
- `/status` is public and shows the Node.js version. Remove it for production.
- Update the platform and run `npm audit`.

## Cost
Beanstalk adds no charge, but EC2, storage, public IPv4, S3 and CloudWatch can be billed.
Check your account plan and credits, and terminate the lab when finished.
