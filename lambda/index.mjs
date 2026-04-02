import { S3Client, GetObjectCommand, PutObjectCommand } from '@aws-sdk/client-s3';

const s3 = new S3Client({ region: 'us-east-1' });

export const handler = async (event) => {
  for (const record of event.Records) {
    const bucket = record.s3.bucket.name;
    const key    = decodeURIComponent(record.s3.object.key.replace(/\+/g, ' '));

    if (!key.startsWith('uploads/')) continue;

    const getCmd   = new GetObjectCommand({ Bucket: bucket, Key: key });
    const response = await s3.send(getCmd);

    const chunks = [];
    for await (const chunk of response.Body) chunks.push(chunk);
    const imageBuffer = Buffer.concat(chunks);

    const filename = key.split('/').pop();
    const parts    = filename.split('.');
    const ext      = parts.pop();
    const baseName = parts.join('.');
    const outKey   = `processed/${baseName}-thumb.${ext}`;

    await s3.send(new PutObjectCommand({
      Bucket:      bucket,
      Key:         outKey,
      Body:        imageBuffer,
      ContentType: response.ContentType,
      Metadata:    { 'original-key': key, 'processed-time': new Date().toISOString() }
    }));

    console.log(`Saved thumbnail: ${outKey}`);
  }
  return { statusCode: 200, body: 'Done' };
};
