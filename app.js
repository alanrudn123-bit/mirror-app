const SUPABASE_URL = "ВСТАВЬ_СЮДА_PROJECT_URL";
const SUPABASE_KEY = "ВСТАВЬ_СЮДА_PUBLISHABLE_KEY";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

let currentUser = null;

function showPage(pageName) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  const page = document.getElementById(pageName);
  if (page) page.classList.add("active");
}

async function register() {
  const email = document.getElementById("authEmail").value.trim();
  const password = document.getElementById("authPassword").value;
  const username = document.getElementById("authUsername").value.trim();

  if (!email || !password || !username) {
    alert("Заполни все поля");
    return;
  }

  const { data, error } = await supabaseClient.auth.signUp({
    email,
    password
  });

  if (error) {
    alert(error.message);
    return;
  }

  if (data.user) {
    const { error: profileError } = await supabaseClient
      .from("profiles")
      .insert({
        id: data.user.id,
        username,
        bio: ""
      });

    if (profileError) {
      alert("Аккаунт создан, но профиль не сохранён: " + profileError.message);
      return;
    }
  }

  alert("Регистрация выполнена!");
  await loadUser();
}

async function login() {
  const email = document.getElementById("authEmail").value.trim();
  const password = document.getElementById("authPassword").value;

  const { error } = await supabaseClient.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    alert(error.message);
    return;
  }

  await loadUser();
}

async function logout() {
  await supabaseClient.auth.signOut();
  currentUser = null;
  showPage("auth");
}

async function loadUser() {
  const { data } = await supabaseClient.auth.getUser();
  currentUser = data.user;

  if (currentUser) {
    showPage("home");
    await loadPosts();
  } else {
    showPage("auth");
  }
}

async function createPost() {
  if (!currentUser) return alert("Сначала войди в аккаунт");

  const input = document.getElementById("postInput");
  const content = input.value.trim();

  if (!content) return alert("Напиши что-нибудь");

  const { error } = await supabaseClient
    .from("posts")
    .insert({
      user_id: currentUser.id,
      content
    });

  if (error) return alert(error.message);

  input.value = "";
  await loadPosts();
}

async function loadPosts() {
  const feed = document.getElementById("feed");
  if (!feed) return;

  const { data, error } = await supabaseClient
    .from("posts")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    feed.textContent = "Не удалось загрузить публикации.";
    return;
  }

  feed.innerHTML = "";

  data.forEach(post => {
    const article = document.createElement("article");
    article.className = "post";

    const text = document.createElement("p");
    text.textContent = post.content || "";

    const date = document.createElement("small");
    date.className = "muted";
    date.textContent = post.created_at
      ? new Date(post.created_at).toLocaleString()
      : "";

    article.append(text, date);
    feed.appendChild(article);
  });
}

document.addEventListener("DOMContentLoaded", async () => {
  await loadUser();

  supabaseClient.auth.onAuthStateChange(() => {
    loadUser();
  });
});
