// Enhanced JavaScript for modern interactions
document.addEventListener("DOMContentLoaded", function () {
  // Demo credentials
  const demoCredentials = {
    umkm: { password: "umkm123", role: "umkm", redirect: "umkm.html" },
    admin: { password: "admin123", role: "admin", redirect: "dashboard.html" },
  };

  // Check if user is already logged in
  checkLoginStatus();

  // Form submission with loading states
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");

  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      handleLogin(this);
    });
  }

  if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
      e.preventDefault();
      handleFormSubmission(this);
    });
  }

  function handleLogin(form) {
    const submitBtn = form.querySelector(".login-btn");
    const username = document.getElementById("login_id").value;
    const password = document.getElementById("password").value;
    const rememberMe = document.getElementById("remember").checked;

    if (submitBtn) {
      // Add loading state
      submitBtn.classList.add("loading");
      submitBtn.disabled = true;

      // Simulate API call
      setTimeout(() => {
        submitBtn.classList.remove("loading");
        submitBtn.disabled = false;

        // Check credentials
        if (demoCredentials[username] && demoCredentials[username].password === password) {
          // Store user data in localStorage
          const userData = {
            username: username,
            role: demoCredentials[username].role,
            loginTime: new Date().toISOString(),
          };

          localStorage.setItem("userData", JSON.stringify(userData));

          // If remember me is checked, store for longer
          if (rememberMe) {
            localStorage.setItem("rememberMe", "true");
          }

          // Show success message
          showAlert(`Login berhasil! Anda login sebagai ${demoCredentials[username].role}.`, "success");

          // Redirect after delay
          setTimeout(() => {
            window.location.href = demoCredentials[username].redirect;
          }, 1500);
        } else {
          // Show error message
          showAlert("Username atau password salah. Silakan coba lagi.", "error");
        }
      }, 1500);
    }
  }

  function handleFormSubmission(form) {
    const submitBtn = form.querySelector(".login-btn");
    if (submitBtn) {
      // Add loading state
      submitBtn.classList.add("loading");
      submitBtn.disabled = true;

      // Simulate API call
      setTimeout(() => {
        submitBtn.classList.remove("loading");
        submitBtn.disabled = false;

        // Show success message
        showAlert("Pendaftaran berhasil! Silakan login dengan akun Anda.", "success");

        // Switch to login tab
        const loginTab = document.querySelector('[data-bs-target="#pills-login"]');
        if (loginTab) {
          loginTab.click();
        }
      }, 2000);
    }
  }

  // Check login status
  function checkLoginStatus() {
    const userData = localStorage.getItem("userData");
    if (userData) {
      const user = JSON.parse(userData);
      console.log(`User ${user.username} is logged in as ${user.role}`);
    }
  }

  // Show alert function
  function showAlert(message, type) {
    // Create alert element
    const alertDiv = document.createElement("div");
    alertDiv.className = `alert alert-${type === "error" ? "danger" : "success"} alert-dismissible fade show`;
    alertDiv.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
          `;

    // Insert alert before the form
    const loginCard = document.querySelector(".login-card");
    if (loginCard) {
      loginCard.insertBefore(alertDiv, loginCard.firstChild);
    }

    // Auto remove after 5 seconds
    setTimeout(() => {
      if (alertDiv.parentNode) {
        alertDiv.remove();
      }
    }, 5000);
  }

  // Enhanced input interactions
  const inputs = document.querySelectorAll(".input-with-icon input");
  inputs.forEach((input) => {
    input.addEventListener("focus", function () {
      this.parentElement.style.transform = "translateY(-2px)";
    });

    input.addEventListener("blur", function () {
      this.parentElement.style.transform = "translateY(0)";
    });
  });

  // Smooth tab transitions
  const tabLinks = document.querySelectorAll('[data-bs-toggle="pill"]');
  tabLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("data-bs-target"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
});

// Logout function
function logout() {
  // Remove user data from localStorage
  localStorage.removeItem("userData");
  localStorage.removeItem("rememberMe");

  // Redirect to login page
  window.location.href = "index.html";
}
