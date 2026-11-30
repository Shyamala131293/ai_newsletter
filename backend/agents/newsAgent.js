const axios = require('axios');

async function fetchArticles(startDate) {
  const response = await axios.get(
    'https://newsapi.ai/api/v1/article/getArticles',
    {
      params: {
        apiKey: '2c487246-bfc3-4973-9803-ec814ce8a509',
        keyword: 'AI technology',
        lang: 'eng',
        isDuplicate: false,
        dateEnd: startDate,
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
