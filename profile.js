
"use strict";

/* TRENDIFY — Profile module */

const TrendifyProfile = {
  data: {
    name: "Пользователь",
    username: "@user",
    bio: "Добро пожаловать в TRENDIFY!",
    avatar: "👤"
  },

  init() {
    this.load();
    this.render();
    this.bind();
  },

  load() {
    try {
      const saved = JSON.parse(
        localStorage.getItem("trendify_profile_v2")
      );

      if (saved) {
        this.data = { ...this.data, ...saved };
      }
    } catch (error) {
      console.error("Profile loading error:", error);
    }
  },

  save() {
    localStorage.setItem(
      "trendify_profile_v2",
      JSON.stringify(this.data)
    );
  },

  update(values) {
    this.data = { ...this.data, ...values };
    this.save();
    this.render();
  },

  render() {
    const name = document.getElementById("profileName");
    const bio = document.getElementById("profileBio");
    const username = document.getElementById("profileUsername");
    const avatar = document.getElementById("profileAvatar");

    if (name) name.textContent = this.data.name;
    if (bio) bio.textContent = this.data.bio;
    if (username) username.textContent = this.data.username;
    if (avatar) avatar.textContent = this.data.avatar;
  },

  bind() {
    const form = document.getElementById("profileForm");

    if (!form) return;

    form.addEventListener("submit", event => {
      event.preventDefault();

      const name = document.getElementById("editName");
      const username = document.getElementById("editUsername");
      const bio = document.getElementById("editBio");

      this.update({
        name: name?.value.trim() || "Пользователь",
        username: username?.value.trim() || "@user",
        bio: bio?.value.trim() || ""
      });

      window.Trendify?.notify("Профиль обновлён!");
    });
  }
};

window.TrendifyProfile = TrendifyProfile;

document.addEventListener("DOMContentLoaded", () => {
  TrendifyProfile.init();
});
