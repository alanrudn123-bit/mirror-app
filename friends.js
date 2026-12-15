async function searchFriends() {
  const input = document.getElementById("friendSearch");
  const results = document.getElementById("friendsList");

  if (!input || !results) return;

  const query = input.value.trim();

  if (!query) {
    results.textContent = "Введи имя пользователя";
    return;
  }

  const { data, error } = await supabaseClient
    .from("profiles")
    .select("id, username, bio")
    .ilike("username", `%${query}%`)
    .limit(20);

  if (error) {
    results.textContent = "Ошибка поиска: " + error.message;
    return;
  }

  results.innerHTML = "";

  data.forEach(user => {
    if (user.id === currentUser?.id) return;

    const card = document.createElement("div");
    card.className = "post";

    const name = document.createElement("h3");
    name.textContent = user.username || "Пользователь";

    const bio = document.createElement("p");
    bio.textContent = user.bio || "Без описания";

    const button = document.createElement("button");
    button.className = "primary";
    button.textContent = "Подписаться";
    button.onclick = () => followUser(user.id, button);

    card.append(name, bio, button);
    results.appendChild(card);
  });

  if (!results.children.length) {
    results.textContent = "Пользователи не найдены";
  }
}

async function followUser(userId, button) {
  if (!currentUser) return alert("Сначала войди в аккаунт");

  const { error } = await supabaseClient
    .from("follows")
    .insert({
      follower_id: currentUser.id,
      following_id: userId
    });

  if (error) {
    alert(error.message);
    return;
  }

  button.textContent = "Вы подписаны";
  button.disabled = true;

  if (typeof loadProfile === "function") {
    await loadProfile();
  }
}
