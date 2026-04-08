document.addEventListener("DOMContentLoaded", () => {
  const passwordInput = document.getElementById("password");
  const toggleButton = document.getElementById("togglePassword");

  if (toggleButton && passwordInput) {
    toggleButton.addEventListener("click", () => {
      const Password = passwordInput.type === "password";
      passwordInput.type = Password ? "text" : "password";
      toggleButton.classList.toggle("fa-eye");
      toggleButton.classList.toggle("fa-eye-slash");
    });
  }
});
