const news = [
  {
    title: "GTA 6 dobio novi leak",
    category: "pc",
    image: "https://picsum.photos/400/300?1"
  },
  {
    title: "FC Mobile novi event",
    category: "mobile",
    image: "https://picsum.photos/400/300?2"
  },
  {
    title: "PS5 Pro glasine",
    category: "console",
    image: "https://picsum.photos/400/300?3"
  },
  {
    title: "Valorant Masters finale",
    category: "esports",
    image: "https://picsum.photos/400/300?4"
  }
];

const container = document.getElementById("news-container");

function renderNews(list) {
  container.innerHTML = "";
  list.forEach(item => {
    container.innerHTML += `
      <div class="news-card">
        <img src="${item.image}">
        <div class="news-content">
          <span>${item.category.toUpperCase()}</span>
          <h3>${item.title}</h3>
        </div>
      </div>
    `;
  });
}

function filterNews(cat) {
  if (cat === "all") renderNews(news);
  else renderNews(news.filter(n => n.category === cat));
}

renderNews(news);