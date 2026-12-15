
"use strict";

/* TRENDIFY — Friends module */

const TrendifyFriends = {
  friends: [],
  requests: [],

  init() {
    this.load();
    this.render();
  },

  load() {
    try {
      this.friends = JSON.parse(
        localStorage.getItem("trendify_friends_list")
      ) || [];

      this.requests = JSON.parse(
        localStorage.getItem("trendify_friend_requests")
      ) || [];
    } catch {
      this.friends = [];
      this.requests = [];
    }
  },

  save() {
    localStorage.setItem(
      "trendify_friends_list",
      JSON.stringify(this.friends)
    );

    localStorage.setItem(
      "trendify_friend_requests",
      JSON.stringify(this.requests)
    );
  },

  add(username) {
    const name = String(username || "").trim();

    if (!name) {
      window.Trendify?.notify("Введи имя пользователя");
      return;
    }

    if (this.friends.includes(name)) {
      window.Trendify?.notify("Этот пользователь уже в друзьях");
      return;
    }

    this.friends.push(name);
    this.save();
    this.render();

    window.Trendify?.notify("Добавлено в список!");
  },

  remove(username) {
    this.friends = this.friends.filter(name => name !== username);
    this.save();
    this.render();
  },

  render() {
    const container = document.getElementById("friendsList");
    if (!container) return;

    container.replaceChildren();

    if (!this.friends.length) {
      const empty = document.createElement("div");
      empty.className = "empty";
      empty.textContent = "Пока никого нет в списке.";
      container.appendChild(empty);
      return;
    }

    this.friends.forEach(username => {
      const row = document.createElement("div");
      row.className = "friend";

      const avatar = document.createElement("div");
      avatar.className = "avatar";
      avatar.textContent = username.charAt(0).toUpperCase();

      const name = document.createElement("b");
      name.textContent = username;

      const remove = document.createElement("button");
      remove.className = "secondary";
      remove.textContent = "Удалить";
      remove.addEventListener("click", () => this.remove(username));

      row.append(avatar, name, remove);
      container.appendChild(row);
    });
  }
};

window.TrendifyFriends = TrendifyFriends;

document.addEventListener("DOMContentLoaded", () => {
  TrendifyFriends.init();
});
