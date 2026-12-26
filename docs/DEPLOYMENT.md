# Deployment

## Before you start
- MFA on the root account; work with an IAM identity.
- Set an AWS Budget alert (it notifies, it does not cap spending).

## Steps
1. `npm ci`, `npm test`, then `npm run zip`.
2. In the AWS Console choose **Mumbai (ap-south-1)** and open Elastic Beanstalk.
3. Create application `aws-builder-lab-nodejs`, web server environment `aws-builder-lab-nodejs-env`.
4. Platform: Node.js 26 on 64bit Amazon Linux 2023. Upload `nodejs-app.zip`. Preset: **Single instance**.
5. Select the service role and EC2 instance profile. Do not attach AdministratorAccess.
6. Allow port 80. Keep 22 closed and do not expose 8080.
7. Create the environment, wait for health **Ok**, then open the URL and `/health`.

## Deploy version 2
Add the environment property `WELCOME_MESSAGE`, or edit the default in `src/config/index.js`.
For a code change, run `npm run zip`, choose **Upload and deploy** and give a new version label.

## Clean up
Terminate the environment. Then check EC2, EBS, Elastic IPs, S3 application versions and CloudWatch log groups.
