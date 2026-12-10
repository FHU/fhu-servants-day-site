// MOBILE MENU
// const mobileIcon = document.getElementById("mobile-icon");
// const mobileIconClose = document.getElementById("mobile-icon-close");
// const mobileMenu = document.getElementById("mobile-menu");
// const overlay = document.getElementById("overlay");

// alert("Hi")

// open mobile menu
// mobileIcon.addEventListener("click", (e) => {
//     e.preventDefault();
//     e.stopPropagation();

//     mobileMenu.classList.remove("hidden");
//     overlay.classList.remove("hidden");
//     overlay.classList.add("fixed");
// });

// close mobile menu
// mobileIconClose.addEventListener("click", (e) => {
//     e.preventDefault();
//     e.stopPropagation();

//     mobileMenu.classList.add("hidden");
//     overlay.classList.add("hidden");
//     overlay.classList.remove("fixed");
// });

// clicking outside closes mobile menu
// document.addEventListener("click", (e) => {
//     if (!mobileMenu.contains(e.target) &&
//         !mobileIcon.contains(e.target)
//     ) {
//         mobileMenu.classList.add("hidden");
//         overlay.classList.add("hidden");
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