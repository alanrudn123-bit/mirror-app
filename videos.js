async function uploadVideo() {
  if (!currentUser) {
    alert("Сначала войди в аккаунт");
    return;
  }

  const input = document.getElementById("videoInput");
  const feed = document.getElementById("videoFeed");
  const file = input?.files?.[0];

  if (!file) {
    alert("Выбери видео");
    return;
  }

  if (!file.type.startsWith("video/")) {
    alert("Выбери видеофайл");
    return;
  }

  if (file.size > 50 * 1024 * 1024) {
    alert("Видео должно быть меньше 50 МБ");
    return;
  }

  feed.textContent = "Загрузка видео...";

  const path = `${currentUser.id}/${Date.now()}_${file.name}`;

  const { error } = await supabaseClient.storage
    .from("videos")
    .upload(path, file);

  if (error) {
    feed.textContent = "Не удалось загрузить: " + error.message;
    return;
  }

  const { data } = supabaseClient.storage
    .from("videos")
    .getPublicUrl(path);

  const video = document.createElement("video");
  video.src = data.publicUrl;
  video.controls = true;
  video.playsInline = true;

  const card = document.createElement("div");
  card.className = "post";
  card.appendChild(video);

  feed.innerHTML = "";
  feed.appendChild(card);

  input.value = "";
}
