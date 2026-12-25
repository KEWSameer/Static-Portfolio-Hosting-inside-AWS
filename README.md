# Secure Static Portfolio on AWS

My personal portfolio, hosted in a private Amazon S3 bucket and served through Amazon CloudFront.

**Live site:** https://ddp6duy99dnly.cloudfront.net/

## Architecture

```mermaid
flowchart LR
    V[Visitor] -->|HTTPS| CF[CloudFront distribution]
    CF -->|Signed request with OAC| S3[(Private S3 bucket)]
    V -. Direct object URL: Access Denied .-> S3
```

## Tech stack

- React, TypeScript, Vite, Tailwind CSS
- Amazon S3 for file storage
- Amazon CloudFront for HTTPS delivery
- Origin Access Control (OAC) for private access to S3
- AWS Region for the bucket: Asia Pacific (Mumbai), `ap-south-1`

## Run locally

You need Node.js 20.19 or later, or 22.12 or later.

```bash
npm install
npm run dev
```

Create the production build:

```bash
npm run build
```

The build output goes to the `dist` folder.

## Deployment steps

1. Built the site with `npm run build`.
2. Created the S3 bucket `1st-portfolio-of-sam`.
3. Uploaded the contents of `dist` (`index.html` and `assets/`).
4. Created a CloudFront distribution named `portfolio-CDN` with the bucket as its origin.
5. Confirmed that the origin uses Origin Access Control.
6. Kept Block all public access turned on and ACLs disabled.
7. Set a bucket policy that allows access from my CloudFront distribution.
8. Set the default root object to `index.html`.

## Bucket policy

Account and distribution IDs are replaced with placeholders.

```json
{
  "Version": "2008-10-17",
  "Id": "PolicyForCloudFrontPrivateContent",
  "Statement": [
    {
      "Sid": "AllowCloudFrontServicePrincipal",
      "Effect": "Allow",
      "Principal": { "Service": "cloudfront.amazonaws.com" },
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::1st-portfolio-of-sam/*",
      "Condition": {
        "ArnLike": {
          "AWS:SourceArn": "arn:aws:cloudfront::ACCOUNT_ID:distribution/DISTRIBUTION_ID"
        }
      }
    }
  ]
}
```

## Problem and fix

**Problem:** The CloudFront domain returned `AccessDenied`.

**Cause:** The distribution had no default root object, so a request for `/` did not map to `index.html`.

**Fix:** Set the default root object to `index.html`, then refreshed the page. The site loaded.

## Security test

| Test | Result |
| --- | --- |
| Open the CloudFront domain | Portfolio loads |
| Open the S3 object URL of `index.html` | Access Denied |

![Portfolio served through CloudFront](screenshots/live-site.png)

![Direct S3 access blocked](screenshots/s3-access-denied.png)

## Cost control

A 1 USD budget in AWS Budgets tracks spending.

## Update the site

1. Run `npm run build`.
2. Upload the new contents of `dist` to the bucket.
3. Create a CloudFront invalidation for `/*`.

## Next steps

- Deploy with GitHub Actions using OIDC
- Rebuild the infrastructure with Terraform
