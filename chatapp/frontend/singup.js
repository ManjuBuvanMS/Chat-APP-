const form = document.getElementById("signupForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const phone = form.phone.value.trim();
  const password = form.password.value;

  try {
    const response = await fetch('http://localhost:3000/api/users/signup', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, phone, password }),
    });

    const data = await response.json();

    if (response.status === 201) {
      alert(data.message || "Successfully signed up");
      form.reset();
    } else if (response.status === 409) {
      alert(data.message || "User already exists, Please Login");
    } else {
      alert(data.message || "Something went wrong");
    }

  } catch (err) {
    console.error("❌ Signup Error:", err);
    alert("Server error. Please try again later.");
  }
});
