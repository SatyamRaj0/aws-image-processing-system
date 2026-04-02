#!/bin/bash
# EC2 User Data Script
# Change S3_BUCKET_NAME before using
S3_BUCKET_NAME="your-bucket-name-here"
echo "S3_BUCKET_NAME=$S3_BUCKET_NAME" >> /etc/environment
# ... rest of script
