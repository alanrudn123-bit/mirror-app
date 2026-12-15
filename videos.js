
"use strict";

/* TRENDIFY — Video module */

const TrendifyVideos = {
  videos: [],

  init() {
    this.load();
    this.bind();
    this.render();
  },

  load() {
    try {
      this.videos = JSON.parse(
        localStorage.getItem("trendify_videos")
      ) || [];
    } catch {
      this.videos = [];
    }
  },

  save() {
    localStorage.setItem(
      "trendify_videos",
      JSON.stringify(this.videos)
    );
  },

  add(title, description, url) {
    if (!title.trim() || !url.trim()) {
      window.Trendify?.notify("Добавь название и ссылку на видео");
      return;
    }

    this.videos.unshift({
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      url: url.trim(),
      likes: 0
    });

    this.save();
    this.render();
    window.Trendify?.notify("Видео добавлено!");
  },

  like(id) {
    const video = this.videos.find(item => item.id === id);
    if (!video) return;

    video.likes++;
    this.save();
    this.render();
  },

  render() {
    const container = document.getElementById("videoFeed");
    if (!container) return;

    container.replaceChildren();

    if (!this.videos.length) {
      const empty = document.createElement("div");
      empty.className = "empty";
      empty.textContent = "Здесь появятся видео сообщества.";
      container.appendChild(empty);
      return;
    }

    this.videos.forEach(video => {
      const card = document.createElement("article");
      card.className = "video-card";

      const title = document.createElement("h3");
      title.textContent = video.title;

      const description = document.createElement("p");
      description.textContent = video.description;

      const link = document.createElement("a");
      link.href = video.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "▶ Смотреть видео";

      const like = document.createElement("button");
      like.className = "primary";
      like.textContent = `♡ ${video.likes}`;

      like.addEventListener("click", () => {
        this.like(video.id);
      });

      card.append(title, description, link, like);
      container.appendChild(card);
    });
  },

  bind() {
    const form = document.getElementById("videoForm");
    if (!form) return;

    form.addEventListener("submit", event => {
      event.preventDefault();

      const title = document.getElementById("videoTitle");
      const description = document.getElementById("videoDescription");
      const url = document.getElementById("videoUrl");

      if (!title || !description || !url) return;

      this.add(title.value, description.value, url.value);
      form.reset();
    });
  }
};

window.TrendifyVideos = TrendifyVideos;

document.addEventListener("DOMContentLoaded", () => {
  TrendifyVideos.init();
});
