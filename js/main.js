// Dynamic year
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Dynamic greeting
  const greetEl = document.getElementById("greeting");
  if (greetEl) {
    const hour = new Date().getHours();
    let greet = "Hello";
    if (hour < 12) greet = "Good morning";
    else if (hour < 18) greet = "Good afternoon";
    else greet = "Good evening";
    greetEl.textContent = greet + "! Welcome to the site.";
  }
});

// FORM VALIDATION
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const msg = document.getElementById("formMsg");

    if (name.length < 2) {
      msg.textContent = "Name must be at least 2 characters.";
      return;
    }

    const emailCheck = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailCheck.test(email)) {
      msg.textContent = "Enter a valid email.";
      return;
    }

    if (message.length < 10) {
      msg.textContent = "Message should be 10+ characters.";
      return;
    }

    msg.textContent = "Message validated successfully!";
    form.reset();
  });
}
