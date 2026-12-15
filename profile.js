async function saveProfile() {
  if (!currentUser) {
    alert("Сначала войди в аккаунт");
    return;
  }

  const username = document.getElementById("usernameInput").value.trim();
  const bio = document.getElementById("bioInput").value.trim();

  if (!username) {
    alert("Введи имя пользователя");
    return;
  }

  const { error } = await supabaseClient
    .from("profiles")
    .update({ username, bio })
    .eq("id", currentUser.id);

  if (error) {
    alert(error.message);
    return;
  }

  alert("Профиль сохранён!");
  await loadProfile();
}

async function loadProfile() {
  if (!currentUser) return;

  const { data, error } = await supabaseClient
    .from("profiles")
    .select("*")
    .eq("id", currentUser.id)
    .single();

  if (error || !data) return;

  const name = document.getElementById("profileName");
  const avatar = document.getElementById("profileAvatar");
  const bio = document.getElementById("profileBio");
  const username = document.getElementById("usernameInput");
  const bioInput = document.getElementById("bioInput");

  if (name) name.textContent = data.username || "Пользователь";
  if (avatar) avatar.textContent = (data.username || "T")[0].toUpperCase();
  if (bio) bio.textContent = data.bio || "Пока нет описания";
  if (username) username.value = data.username || "";
  if (bioInput) bioInput.value = data.bio || "";

  const { count: posts } = await supabaseClient
    .from("posts")
    .select("*", { count: "exact", head: true })
    .eq("user_id", currentUser.id);

  const { count: followers } = await supabaseClient
    .from("follows")
    .select("*", { count: "exact", head: true })
    .eq("following_id", currentUser.id);

  const { count: following } = await supabaseClient
    .from("follows")
    .select("*", { count: "exact", head: true })
    .eq("follower_id", currentUser.id);

  const postsCount = document.getElementById("postsCount");
  const followersCount = document.getElementById("followersCount");
  const followingCount = document.getElementById("followingCount");

  if (postsCount) postsCount.textContent = posts || 0;
  if (followersCount) followersCount.textContent = followers || 0;
  if (followingCount) followingCount.textContent = following || 0;
}

