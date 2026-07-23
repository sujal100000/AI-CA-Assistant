// =============================
// AI CA Assistant Authentication
// =============================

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

// Open Forgot Password
function openForgotPassword() {
  document.getElementById("forgotModal").classList.remove("hidden");
}

// Close Forgot Password
function closeForgotPassword() {
  document.getElementById("forgotModal").classList.add("hidden");
}

// =============================
// LOGIN
// =============================

function login() {

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (username === "" || password === "") {

    alert("Please enter username and password.");

    return;

  }

  // Fake login for now
  localStorage.setItem("user", username);

  alert("Login Successful 🎉");

  // Redirect to dashboard
  window.location.href = "dashboard.html";

}

// =============================
// SIGNUP
// =============================

function signup() {

  const name = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const username = document.getElementById("newUsername").value.trim();
  const password = document.getElementById("newPassword").value.trim();
  const confirm = document.getElementById("confirmPassword").value.trim();

  if (name === "" || email === "" || username === "" || password === "") {

    alert("Please fill all fields.");

    return;

  }

  if (password !== confirm) {

    alert("Passwords do not match.");

    return;

  }

  alert("Account Created Successfully 🎉");

  showLogin();

}

// =============================
// RESET PASSWORD
// =============================

function resetPassword() {

  const email = document.getElementById("resetEmail").value.trim();

  if (email === "") {

    alert("Enter your email.");

    return;

  }

  alert("Password reset link sent to\n" + email);

  closeForgotPassword();

}

// =============================
// ENTER KEY SUPPORT
// =============================

document.addEventListener("keydown", function (e) {

  if (e.key === "Enter") {

    if (!document.getElementById("loginCard").classList.contains("hidden")) {

      login();

    }

  }

});

// =============================
// Close Modal when clicking outside
// =============================

window.onclick = function (e) {

  const modal = document.getElementById("forgotModal");

  if (e.target === modal) {

    closeForgotPassword();

  }

}