const btn = document.getElementById("dropdownBtn");
const menu = document.getElementById("dropdownMenu");

btn.addEventListener("click", (e) => {
  e.stopPropagation(); // prevent closing immediately
  menu.classList.toggle("show");
  btn.classList.toggle("active");
});

// Close when clicking outside
document.addEventListener("click", (e) => {
  if (!btn.contains(e.target) && !menu.contains(e.target)) {
    menu.classList.remove("show");
    btn.classList.remove("active");
  }
});

