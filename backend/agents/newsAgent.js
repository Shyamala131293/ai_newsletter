const axios = require('axios');

async function fetchArticles(startDate) {
  const response = await axios.get(
    'https://newsapi.ai/api/v1/article/getArticles',
    {
      params: {
        apiKey: process.env.NEWS_API_KEY,
        keyword: 'AI technology',
        lang: 'eng',
        isDuplicate: false,
        date: startDate,
      },
    }
  );

  return (response.data?.articles?.results || [])
    .slice(0, 10)
    .map(article => ({
      title: article.title || 'Untitled',
      url: article.url,
      text: article.body || article.content || article.title || '',
    }));
}

module.exports = { fetchArticles };
