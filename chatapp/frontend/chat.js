const chatWindow = document.getElementById("chatWindow");
const messageForm = document.getElementById("messageForm");
const messageInput = document.getElementById("messageInput");
const userList = document.getElementById("userList");

const token = localStorage.getItem("token");
const apiBaseUrl = "http://localhost:3000";

// Decode JWT to get user info
function parseJwt(token) {
  const base64Url = token.split('.')[1];
  const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
  const jsonPayload = decodeURIComponent(
    atob(base64)
      .split('')
      .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
      .join('')
  );
  return JSON.parse(jsonPayload);
}

const currentUser = parseJwt(token);
console.log("Logged-in user:", currentUser); // 🐞 Debugging

// Fetch users
async function fetchUsers() {
  try {
    const res = await fetch(`${apiBaseUrl}/api/users`, {
      headers: { Authorization: token },
    });
    const users = await res.json();
    userList.innerHTML = users.map((user) => `<li>${user.name}</li>`).join("");
  } catch (err) {
    console.error("Error fetching users:", err);
  }
}

// Fetch messages
async function fetchMessages() {
  try {
    const res = await fetch(`${apiBaseUrl}/api/messages`, {
      headers: { Authorization: token },
    });
    const messages = await res.json();

    chatWindow.innerHTML = messages
      .map((msg) => {
        const isCurrentUser = msg.userId === currentUser.id;
        console.log(`Msg: "${msg.message}" from ${msg.senderName} → ${isCurrentUser ? "own-message" : "other-message"}`);

        return `
          <div class="${isCurrentUser ? 'own-message' : 'other-message'}">
            <strong>${msg.senderName}</strong><br />
            ${msg.message}
          </div>
        `;
      })
      .join("");

    chatWindow.scrollTop = chatWindow.scrollHeight;
  } catch (err) {
    console.error("Error fetching messages:", err);
  }
}

// Send message
messageForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const message = messageInput.value.trim();
  if (!message) return;

  try {
    await fetch(`${apiBaseUrl}/api/messages`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: token,
      },
      body: JSON.stringify({ message }),
    });

    messageInput.value = "";
    fetchMessages();
  } catch (err) {
    console.error("Message send error:", err);
  }
});

window.onload = () => {
  fetchUsers();
  fetchMessages();
  setInterval(fetchMessages, 2000);
};
