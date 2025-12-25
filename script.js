// Smooth scroll for navbar links
document.querySelectorAll("nav ul li a").forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// "Get Started" button scrolls to About section
document.querySelector("button").addEventListener("click", () => {
  document.querySelector(".about").scrollIntoView({ behavior: "smooth" });
});

// Contact form validation
const form = document.querySelector(".contact-form");
form.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = form.querySelector("input[type='text']").value.trim();
  const email = form.querySelector("input[type='email']").value.trim();
  const message = form.querySelector("textarea").value.trim();

  if (!name || !email || !message) {
    alert("Please fill in all fields!");
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    alert("Please enter a valid email address!");
    return;
  }

  alert("Thank you, " + name + "! Your message has been sent.");
  form.reset();
});
