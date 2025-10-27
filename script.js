function validateLogin() {
  const user = document.getElementById("username").value.trim();
  const pass = document.getElementById("password").value.trim();
  const error = document.getElementById("error");

  if (user === "" || pass === "") {
    error.textContent = "⚠️ Please fill all fields!";
    return false;
  }

  if (!/^[A-Za-z0-9]+$/.test(user)) {
    error.textContent = "❌ Invalid Roll Number format.";
    return false;
  }

  if (pass.length < 6) {
    error.textContent = "🔒 Password must be at least 6 characters.";
    return false;
  }

  if (user === "SRM123" && pass === "srm@2025") {
    alert("✅ Login Successful!");
    window.location.href = "index.html";
    return false;
  } else {
    error.textContent = "❌ Incorrect Roll Number or Password.";
    return false;
  }
}
