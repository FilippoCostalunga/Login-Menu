const passwordInput = document.getElementById("password");
const toggleButton = document.getElementById("toggle-password");

toggleButton.addEventListener("click", function () {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        toggleButton.setAttribute("aria-label", "Hide password");
    } else {
        passwordInput.type = "password";
        toggleButton.setAttribute("aria-label", "Show password");
    }
    passwordInput.classList.toggle("visible");
});