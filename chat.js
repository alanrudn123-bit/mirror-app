
"use strict";

/* TRENDIFY — Chat module */

const TrendifyChat = {
  chats: {},
  currentUser: null,

  init() {
    this.load();
    this.bind();
  },

  load() {
    try {
      this.chats = JSON.parse(
        localStorage.getItem("trendify_chats")
      ) || {};
    } catch {
      this.chats = {};
    }
  },

  save() {
    localStorage.setItem(
      "trendify_chats",
      JSON.stringify(this.chats)
    );
  },

  open(username) {
    this.currentUser = username;

    if (!this.chats[username]) {
      this.chats[username] = [];
    }

    const area = document.getElementById("chatArea");
    if (!area) return;

    area.replaceChildren();

    const heading = document.createElement("h3");
    heading.textContent = "Чат с " + username;

    const messages = document.createElement("div");
    messages.id = "chatMessages";
    messages.className = "panel";

    const input = document.createElement("input");
    input.id = "chatInput";
    input.placeholder = "Напиши сообщение...";

    const send = document.createElement("button");
    send.className = "primary";
    send.textContent = "Отправить";
    send.addEventListener("click", () => this.send());

    area.append(heading, messages, input, send);

    this.renderMessages();
  },

  send() {
    const input = document.getElementById("chatInput");
    if (!input || !input.value.trim() || !this.currentUser) return;

    this.chats[this.currentUser].push({
      text: input.value.trim(),
      sender: "Вы",
      date: new Date().toISOString()
    });

    this.save();
    input.value = "";
    this.renderMessages();
  },

  renderMessages() {
    const container = document.getElementById("chatMessages");
    if (!container || !this.currentUser) return;

    container.replaceChildren();

    this.chats[this.currentUser].forEach(message => {
      const item = document.createElement("p");
      item.textContent = message.sender + ": " + message.text;
      item.style.padding = "10px";
      container.appendChild(item);
    });

    container.scrollTop = container.scrollHeight;
  },

  bind() {
    document.addEventListener("keydown", event => {
      if (
        event.key === "Enter" &&
        event.target.id === "chatInput"
      ) {
        this.send();
      }
    });
  }
};

window.TrendifyChat = TrendifyChat;

document.addEventListener("DOMContentLoaded", () => {
  TrendifyChat.init();
});
