const menuButton = document.getElementById("navMenuButton");
const navigationLinks = document.getElementById("navigationLinks");
const backToTopButton = document.getElementById("backToTop");

menuButton.addEventListener("click", function () {
    const menuIsOpen = navigationLinks.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", menuIsOpen);

    if (menuIsOpen) {
        menuButton.setAttribute("aria-label", "Close navigation menu");
    } else {
        menuButton.setAttribute("aria-label", "Open navigation menu");
    }
});

navigationLinks.addEventListener("click", function (event) {
    if (!event.target.classList.contains("nav-link")) {
        return;
    }

    navigationLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation menu");
});

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        backToTopButton.style.display = "block";
    } else {
        backToTopButton.style.display = "none";
    }
});

backToTopButton.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

console.log("Repository application loaded");