const form = document.getElementById("loginForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = form.email.value.trim();
  const password = form.password.value;

  console.log("📩 Sending login request with:", email, password);

  try {
    const response = await fetch('http://localhost:3000/api/users/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();
    console.log("✅ Response received:", data);

    if (response.status === 200) {
      alert("Login successful!");
      localStorage.setItem("token", data.token);
      console.log("✅ Redirecting to chat.html...");
      window.location.href = "/chat.html";
    } else {
      alert(data.message || "Login failed");
      console.log("❌ Login failed:", response.status, data.message);
    }
  } catch (error) {
    console.error("🚨 Login error:", error);
    alert("Server error. Try again later.");
  }
});
