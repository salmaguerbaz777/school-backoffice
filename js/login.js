// ==========================
// login.js — LOGIN ONLY
// ==========================
console.log("login.js loaded");

const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === "admin" && password === "admin") {
      localStorage.setItem("isLoggedIn", "true");
      window.location.href = "dashboard.html";
    } else {
      document.getElementById("error").innerText = "Invalid credentials";
    }
  });
}
