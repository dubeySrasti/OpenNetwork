const navLinks = document.querySelectorAll(".navbar-nav a");
navLinks.forEach(link => {
  link.addEventListener("click", function () {
    navLinks.forEach(l => l.classList.remove("active"));
    this.classList.add("active");
  });
});

window.addEventListener("scroll", () => {
  let fromTop = window.scrollY;
  navLinks.forEach(link => {
    let section = document.querySelector(link.hash);
    if (section) {
      if (
        section.offsetTop <= fromTop + 80 &&
        section.offsetTop + section.offsetHeight > fromTop + 80
      ) {
        navLinks.forEach(l => l.classList.remove("active"));
        link.classList.add("active");
      }
    }
  });
});