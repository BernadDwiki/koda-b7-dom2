const input = document.getElementById("passwordInput");
const eyeIcon = document.getElementById("eyeIcon");

const eyeOpen = "https://www.svgrepo.com/show/505373/eye-open.svg";
const eyeClosed = "https://www.svgrepo.com/show/488930/eye-closed.svg";

eyeIcon.src = eyeClosed;

function togglePassword() {
  if (input.type === "password") {
    input.type = "text";
    eyeIcon.src = eyeOpen;
  } else {
    input.type = "password";
    eyeIcon.src = eyeClosed;
  }
}
