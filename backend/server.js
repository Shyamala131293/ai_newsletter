const { fetchArticles } = require('./agents/newsAgent');
const { summarizeArticle } = require('./agents/summarizerAgent');
// const { sendNewsletterEmail } = require('./agents/emailAgent');
const express = require('express');
const cors = require('cors');
const axios = require('axios');
const sgMail = require('@sendgrid/mail');
const { HfInference } = require('@huggingface/inference');

const app = express();

app.use(express.json({ limit: '20mb' }));

const allowedOrigins = [
  'https://ai-newsletter-1-cwxb.onrender.com',
  'http://localhost:3000'
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    }
  })
);

app.options('*', cors());
// SendGrid
// sgMail.setApiKey(process.env.SENDGRID_API_KEY);

// Hugging Face
const hf = new HfInference(process.env.hf_key);

// NewsAPI.ai
const NEWS_API_KEY =
  '2c487246-bfc3-4973-9803-ec814ce8a509';

// Health
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ready'
  });
});

app.post('/api/fetch-and-process', async (req, res) => {
  try {
    const { startDate } = req.body;
    if (!startDate) {
      return res.status(400).json({ error: 'startDate is required' });
    }

    const articles = await fetchArticles(startDate);
    const processed = await Promise.all(
      articles.map(async article => ({
        title: article.title,
        url: article.url,
        summary: await summarizeArticle(article.text),
      }))
    );

    res.json({ count: processed.length, articles: processed });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch/process articles' });
  }
});

app.post('/api/send-email', async (req, res) => {
  try {
    const { recipientEmails, pdfBase64 } = req.body;
    if (!Array.isArray(recipientEmails) || !recipientEmails.length || !pdfBase64) {
      return res.status(400).json({ error: 'recipientEmails and pdfBase64 are required' });
    }

    await sendNewsletterEmail(recipientEmails, pdfBase64);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Send email failed' });
  }
});

const port = process.env.PORT || 4000;
app.listen(port, '0.0.0.0', () => console.log(`Listening on ${port}`));
