const express = require('express');
const { S3Client, PutObjectCommand, GetObjectCommand } = require('@aws-sdk/client-s3');
const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');

const app    = express();
const PORT   = 3000;
const BUCKET = process.env.S3_BUCKET_NAME;

app.use(express.json());
app.use(express.static('public'));

const s3 = new S3Client({ region: 'us-east-1' });

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'healthy', bucket: BUCKET, time: new Date().toISOString() });
});

app.post('/get-upload-url', async (req, res) => {
  try {
    const { filename, contentType } = req.body;
    const key     = `uploads/${Date.now()}-${filename}`;
    const command = new PutObjectCommand({ Bucket: BUCKET, Key: key, ContentType: contentType });
    const url     = await getSignedUrl(s3, command, { expiresIn: 300 });
    res.json({ uploadUrl: url, key });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/get-download-url', async (req, res) => {
  try {
    const { key }   = req.query;
    const command   = new GetObjectCommand({ Bucket: BUCKET, Key: key });
    const url       = await getSignedUrl(s3, command, { expiresIn: 300 });
    res.json({ downloadUrl: url });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => console.log(`Server on port ${PORT} | Bucket: ${BUCKET}`));
