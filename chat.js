async function sendMessage() {
  if (!currentUser) {
    alert("Сначала войди в аккаунт");
    return;
  }

  const input = document.getElementById("chatMessage");
  const chatList = document.getElementById("chatList");
  const message = input.value.trim();

  if (!message) return;

  const item = document.createElement("div");
  item.className = "post";
  item.textContent = "Вы: " + message;

  chatList.appendChild(item);
  input.value = "";
}
