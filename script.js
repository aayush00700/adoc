function toggleMenu() {
  const navLinks = document.getElementById("navLinks");
  navLinks.classList.toggle("active");
}

function closeMenu() {
  const navLinks = document.getElementById("navLinks");
  navLinks.classList.remove("active");
}

function toggleDescription(button) {
  const desc = button.previousElementSibling;
  desc.classList.toggle("hidden");
  button.textContent = desc.classList.contains("hidden") ? "More" : "Less";
}

document.getElementById("themeToggle").addEventListener("change", function () {
  if (this.checked) {
    document.documentElement.setAttribute("data-theme", "dark");
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
});
