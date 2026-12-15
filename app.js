
"use strict";

/* TRENDIFY 2.0 — Main application */

const Trendify = {
  state: {
    page: "home",
    posts: [],
    friends: [],
    profile: {
      name: "Пользователь",
      bio: "Добро пожаловать в TRENDIFY!"
    }
  },

  init() {
    this.load();
    this.bindNavigation();
    this.render();
    console.log("TRENDIFY 2.0 запущен!");
  },

  load() {
    try {
      this.state.posts = JSON.parse(
        localStorage.getItem("trendify_posts")
      ) || [];

      this.state.friends = JSON.parse(
        localStorage.getItem("trendify_friends")
      ) || [];

      this.state.profile = JSON.parse(
        localStorage.getItem("trendify_profile")
      ) || this.state.profile;
    } catch (error) {
      console.error("Ошибка загрузки:", error);
    }
  },

  save() {
    localStorage.setItem(
      "trendify_posts",
      JSON.stringify(this.state.posts)
    );

    localStorage.setItem(
      "trendify_friends",
      JSON.stringify(this.state.friends)
    );

    localStorage.setItem(
      "trendify_profile",
      JSON.stringify(this.state.profile)
    );
  },

  bindNavigation() {
    document.querySelectorAll("[data-page]").forEach(button => {
      button.addEventListener("click", () => {
        this.navigate(button.dataset.page);
      });
    });
  },

  navigate(page) {
    const target = document.getElementById(page);

    if (!target) return;

    document.querySelectorAll(".page").forEach(section => {
      section.classList.remove("active");
    });

    target.classList.add("active");
    this.state.page = page;

    document.querySelectorAll("[data-page]").forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.page === page
      );
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  },

  createPost(text) {
    const cleanText = String(text || "").trim();

    if (!cleanText) {
      this.notify("Напиши текст публикации");
      return;
    }

    this.state.posts.unshift({
      id: Date.now(),
      text: cleanText,
      likes: 0,
      createdAt: new Date().toISOString()
    });

    this.save();
    this.render();
    this.notify("Публикация создана!");
  },

  likePost(id) {
    const post = this.state.posts.find(item => item.id === id);

    if (!post) return;

    post.likes++;
    this.save();
    this.render();
  },

  addFriend(name) {
    if (!name || this.state.friends.includes(name)) return;

    this.state.friends.push(name);
    this.save();
    this.notify("Добавлено в друзья!");
  },

  updateProfile(name, bio) {
    this.state.profile.name = String(name || "Пользователь").trim();
    this.state.profile.bio = String(bio || "").trim();

    this.save();
    this.render();
    this.notify("Профиль обновлён!");
  },

  search(query) {
    const value = String(query || "").toLowerCase().trim();

    return this.state.posts.filter(post =>
      post.text.toLowerCase().includes(value)
    );
  },

  render() {
    this.renderFeed();
    this.renderProfile();
  },

  renderFeed() {
    const feed = document.getElementById("feed");

    if (!feed) return;

    feed.replaceChildren();

    if (!this.state.posts.length) {
      const empty = document.createElement("div");
      empty.className = "empty";
      empty.textContent = "Пока нет публикаций. Создай первую!";
      feed.appendChild(empty);
      return;
    }

    this.state.posts.forEach(post => {
      const article = document.createElement("article");
      article.className = "post";

      const header = document.createElement("div");
      header.className = "post-head";

      const avatar = document.createElement("div");
      avatar.className = "avatar";
      avatar.textContent = "Я";

      const username = document.createElement("b");
      username.textContent = this.state.profile.name;

      header.append(avatar, username);

      const info = document.createElement("div");
      info.className = "post-info";

      const caption = document.createElement("p");
      caption.textContent = post.text;

      const likes = document.createElement("b");
      likes.textContent = `${post.likes} отметок нравится`;

      const actions = document.createElement("div");
      actions.className = "post-actions";

      const likeButton = document.createElement("button");
      likeButton.className = "action";
      likeButton.textContent = "♡";

      likeButton.addEventListener("click", () => {
        this.likePost(post.id);
      });

      actions.appendChild(likeButton);
      info.append(caption, likes);
      article.append(header, info, actions);
      feed.appendChild(article);
    });
  },

  renderProfile() {
    const name = document.getElementById("profileName");
    const bio = document.getElementById("profileBio");
    const count = document.getElementById("postCount");
    const friendCount = document.getElementById("friendCount");

    if (name) name.textContent = this.state.profile.name;
    if (bio) bio.textContent = this.state.profile.bio;
    if (count) count.textContent = this.state.posts.length;
    if (friendCount) friendCount.textContent = this.state.friends.length;
  },

  notify(message) {
    let toast = document.getElementById("toast");

    if (!toast) {
      toast = document.createElement("div");
      toast.id = "toast";
      document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.style.display = "block";

    clearTimeout(this.toastTimer);

    this.toastTimer = setTimeout(() => {
      toast.style.display = "none";
    }, 2500);
  }
};

window.Trendify = Trendify;

document.addEventListener("DOMContentLoaded", () => {
  Trendify.init();
});
