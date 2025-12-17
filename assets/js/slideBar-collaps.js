const SIDEBAR_STATE_KEY = "SIDEBAR_COLLAPSED";

function toggleSlidebar() {
  const sidebar = document.querySelector(".slidebar");
  const icon = document.getElementById("toggleIcon");

  const isCollapsed = sidebar.classList.toggle("collapsed");

  icon.textContent = isCollapsed ? "▶" : "◀";
  localStorage.setItem(SIDEBAR_STATE_KEY, isCollapsed);
}

document.addEventListener("DOMContentLoaded", () => {
  const sidebar = document.querySelector(".slidebar");
  const icon = document.getElementById("toggleIcon");
  const toggleBtn = document.querySelector(".phan-thu-gon");

  const isCollapsed = localStorage.getItem(SIDEBAR_STATE_KEY) === "true";

  if (isCollapsed) {
    sidebar.classList.add("collapsed");
    icon.textContent = "▶";
  }

  toggleBtn.addEventListener("click", toggleSlidebar);
});
