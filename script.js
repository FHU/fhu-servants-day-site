const mobileIcon = document.getElementById("mobile-icon");
const mobileIconClose = document.getElementById("mobile-icon-close");
const mobileMenu = document.getElementById("mobile-menu");

// open mobile menu
mobileIcon.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();

    mobileMenu.classList.toggle("open");
    document.body.classList.add("menu-open");
    mobileIcon.style.display = "none";
    mobileIconClose.style.display = "block";
});

// close mobile menu
mobileIconClose.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();

    mobileMenu.classList.remove("open");
    document.body.classList.remove("menu-open");
    mobileIcon.style.display = "block";
    mobileIconClose.style.display = "none";
});

// clicking outside closes mobile menu
// document.addEventListener("click", (e) => {
//     if (!mobileMenu.contains(e.target) &&
//         !mobileIcon.contains(e.target)
//     ) {
//         mobileMenu.classList.remove("open");
//         mobileIcon.style.display = "block";
//         mobileIconClose.style.display = "none";
//     }
// });

// const buttonsSecondary = document.querySelectorAll("button.secondary:not(.pagination *)");

// buttonsSecondary.forEach(button => {
//     button.addEventListener("click", () => {
//         button.classList.toggle("active");
//     });
// });

document.addEventListener("click", (e) => {
    const button = e.target.closest("button, .button");

    if (button && !button.closest(".pagination")) {
        button.classList.toggle("active");

        const svg = button.querySelector("svg");

        if (svg) {
            svg.classList.toggle("svg-active");
        }
    }
});