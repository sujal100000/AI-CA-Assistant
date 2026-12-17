// =============================
// AI CA Assistant Authentication
// =============================

const API_BASE_URL = location.origin;

// Show Signup
function showSignup() {
  document.getElementById("loginCard").classList.add("hidden");
  document.getElementById("signupCard").classList.remove("hidden");
}

// Show Login
function showLogin() {
  document.getElementById("signupCard").classList.add("hidden");
  document.getElementById("loginCard").classList.remove("hidden");
}

// LOGIN
// =============================

async function login() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  if (!username || !password) {
    alert("Please enter username and password.");
    return;
  }

  try {
    const body = new URLSearchParams();
    body.append("username", username);
    body.append("password", password);

    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.detail || "Login failed.");
      return;
    }

    sessionStorage.setItem("token", data.access_token);
    window.location.href = "dashboard.html";
  } catch (error) {
    console.error(error);
    alert("Unable to connect to the server.");
  }
}

// =============================
// SIGNUP
// =============================

async function signup() {
  const name = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const username = document.getElementById("newUsername").value.trim();
  const password = document.getElementById("newPassword").value;
  const confirm = document.getElementById("confirmPassword").value;

  if (!name || !email || !username || !password) {
    alert("Please fill all fields.");
    return;
  }

  if (password !== confirm) {
    alert("Passwords do not match.");
    return;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/auth/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        full_name: name,
        email,
        username,
        password
      })
    });

    const data = await response.json();

    if (!response.ok) {
      alert(Array.isArray(data.detail) ? data.detail.map(e => e.loc.at(-1) + ": " + e.msg).join("\n") : data.detail);
      return;
    }

    alert("Account created successfully! Please log in.");
    showLogin();
  } catch (error) {
    console.error(error);
    alert("Unable to connect to the server.");
  }
}

// =============================

for (const [id, submit] of [["loginCard", login], ["signupCard", signup]]) {
  document.querySelector("#" + id + " form").onsubmit = async event => {
    event.preventDefault();
    const button = event.currentTarget.querySelector("button");
    button.disabled = true;
    try { await submit(); } finally { button.disabled = false; }
  };
}
