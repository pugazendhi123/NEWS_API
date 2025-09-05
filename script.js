const apiKey = '65cd56e3728d43f68ab97aec80852b71'; // Replace with your API key
const newsContainer = document.getElementById('newsContainer');
const form = document.getElementById('newsForm');
const topicInput = document.getElementById('topicInput');

form.addEventListener('submit', function(e) {
  e.preventDefault();
  const topic = topicInput.value.trim();
  if (topic) {
    fetchNews(topic);
  }
});

function fetchNews(topic) {
  const url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(topic)}&apiKey=${apiKey}`;

  fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error('News API error');
      }
      return response.json();
    })
    .then(data => {
      displayNews(data.articles);
    })
    .catch(error => {
      newsContainer.innerHTML = `<p>Error: ${error.message}</p>`;
    });
}

function displayNews(articles) {
  newsContainer.innerHTML = '';

  if (!articles.length) {
    newsContainer.innerHTML = '<p>No articles found.</p>';
    return;
  }

  articles.forEach(article => {
    const card = document.createElement('div');
    card.className = 'news-card';

    card.innerHTML = `
      <img src="${article.urlToImage || ''}" alt="News Image">
      <h3>${article.title}</h3>
      <p>${article.description || 'No description available.'}</p>
    `;

    newsContainer.appendChild(card);
  });
}
