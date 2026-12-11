# Deploy FocusBoard on AWS

This template creates a **private S3 bucket** and a CloudFront distribution. Visitors receive the site over HTTPS through CloudFront; the bucket itself blocks public access. CloudFront uses Origin Access Control to read the website files.

```mermaid
flowchart LR
  Visitor[Visitor] -->|HTTPS| CloudFront[CloudFront]
  CloudFront -->|Private read| S3[S3 bucket]
```

## Before you start

- An AWS account with permission to create CloudFormation, S3, and CloudFront resources.
- AWS CLI installed and configured for your account (`aws configure`).
- Open a terminal in the extracted FocusBoard project folder.

## 1. Create the AWS resources

In PowerShell, run:

```powershell
aws cloudformation deploy --template-file aws/template.yaml --stack-name focusboard-static-site
```

CloudFront deployment can take several minutes. Get the bucket name and distribution ID after the stack completes:

```powershell
$BucketName = aws cloudformation describe-stacks --stack-name focusboard-static-site --query "Stacks[0].Outputs[?OutputKey=='WebsiteBucketName'].OutputValue" --output text
$DistributionId = aws cloudformation describe-stacks --stack-name focusboard-static-site --query "Stacks[0].Outputs[?OutputKey=='CloudFrontDistributionId'].OutputValue" --output text
$WebsiteUrl = aws cloudformation describe-stacks --stack-name focusboard-static-site --query "Stacks[0].Outputs[?OutputKey=='WebsiteURL'].OutputValue" --output text
```

## 2. Upload the website files

```powershell
aws s3 cp index.html "s3://$BucketName/index.html" --content-type "text/html"
aws s3 cp style.css "s3://$BucketName/style.css" --content-type "text/css"
aws s3 cp script.js "s3://$BucketName/script.js" --content-type "application/javascript"
```

## 3. Open the live website

```powershell
Write-Output $WebsiteUrl
```

Open the printed URL in a browser. If you update the files later, upload them again and clear CloudFront's cached copies:

```powershell
aws cloudfront create-invalidation --distribution-id $DistributionId --paths "/*"
```

## Clean up

The S3 bucket is retained if you delete the CloudFormation stack, to reduce the chance of accidental data loss. Empty the bucket first, then delete it separately from the S3 console if you no longer need it. Delete the CloudFormation stack and CloudFront distribution when finished; CloudFront deletion may require disabling the distribution first.

## Notes

- This is an AWS deployment template, not a live deployment. Run it in your AWS account to create the public HTTPS URL.
- FocusBoard saves tasks in each visitor's browser using `localStorage`; it does not store task data in AWS.
- AWS may charge for resources or requests. Review the current AWS pricing for S3, CloudFront, and CloudFormation before deploying.
