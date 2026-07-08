const express = require("express");
const cors = require("cors");
const Parser = require("rss-parser");
const cron = require("node-cron");

const app = express();
const parser = new Parser();

app.use(cors());

let articles = [];

const feeds = [
  "https://www.bleepingcomputer.com/feed/",
  "https://feeds.feedburner.com/TheHackersNews"
];

async function fetchNews() {
  try {
    let news = [];

    for (const url of feeds) {
      const feed = await parser.parseURL(url);

      feed.items.forEach(item => {
        news.push({
          title: item.title,
          description: item.contentSnippet || item.content || "",
          link: item.link,
          date: item.pubDate,
          image: item.enclosure?.url || null,
          source: feed.title
        });
      });
    }

    news.sort(
      (a, b) =>
        new Date(b.date) - new Date(a.date)
    );

    articles = news;
    console.log("Updated:", news.length);
  } catch (err) {
    console.log(err);
  }
}

fetchNews();

cron.schedule("*/5 * * * *", fetchNews);

app.get("/api/news", (req, res) => {
  res.json(articles);
});

app.listen(5000, () =>
  console.log("Server running")
);