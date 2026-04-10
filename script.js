const darkModeBtn = document.getElementById("darkModeBtn");
const body = document.body;
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

window.addEventListener("DOMContentLoaded", function () {
  body.classList.add("dark-mode");
  darkModeBtn.textContent = "Light Mode";
});

darkModeBtn.addEventListener("click", function () {
  body.classList.toggle("dark-mode");

  if (body.classList.contains("dark-mode")) {
    darkModeBtn.textContent = "Light Mode";
  } else {
    darkModeBtn.textContent = "Dark Mode";
  }
});

menuBtn.addEventListener("click", function () {
  const isOpen = navLinks.classList.toggle("show");
  menuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
});

const navItems = navLinks.querySelectorAll("a");

navItems.forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("show");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.querySelector("i").className = "fas fa-bars";
  });
});
