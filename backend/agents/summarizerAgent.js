const { HfInference } = require('@huggingface/inference');

const hf = new HfInference(process.env.HF_TOKEN);

async function summarizeArticle(text) {
  if (!text?.trim()) return '';

  const result = await hf.summarization({
    model: 'facebook/bart-large-cnn',
    inputs: text.slice(0, 1000),
  });

  return result.summary_text || '';
}

module.exports = { summarizeArticle };
