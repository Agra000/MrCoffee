const order = document.getElementById("order");
const menuClick = document.getElementById("menuBtn");
const closeMenu = document.getElementById("closeBtn");
const header = document.getElementById("navHeader");
const filterButtons = document.querySelectorAll(".filter-btn");
const menuItems = document.querySelectorAll(".menu-item");

order.addEventListener("click", () => {
  window.location.href = "order.html";
});

menuClick.addEventListener("click", () => {
  header.classList.toggle("show");
  menuClick.style.display = "none";
});

closeMenu.addEventListener("click", () => {
  menuClick.click();
  menuClick.style.display = "block";
});



filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const filterValue = button.getAttribute("data-filter");

    menuItems.forEach((item) => {
      if (filterValue === "all" || item.classList.contains(filterValue)) {
        item.style.display = "flex";
      } else {
        item.style.display = "none";
      }
    });
  });
});