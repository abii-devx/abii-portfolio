
// ============================
// ABINAYA PORTFOLIO JAVASCRIPT
// ============================

// 1. MOBILE NAVIGATION MENU

const nav = document.querySelector("nav");
const navList = document.querySelector("nav ul");

const menuButton = document.createElement("button");

menuButton.className = "menu-toggle";
menuButton.innerHTML = "☰";
menuButton.setAttribute("aria-label", "Open navigation menu");
menuButton.setAttribute("aria-expanded", "false");

nav.insertBefore(menuButton, navList);

menuButton.addEventListener("click", () => {
    const isOpen = navList.classList.toggle("open");

    menuButton.innerHTML = isOpen ? "✕" : "☰";
    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );
});

// Close menu after clicking a navigation link

document.querySelectorAll("nav ul a").forEach(link => {
    link.addEventListener("click", () => {
        navList.classList.remove("open");
        menuButton.innerHTML = "☰";
        menuButton.setAttribute("aria-expanded", "false");
    });
});

// 2. SCROLL REVEAL ANIMATION

const sections = document.querySelectorAll("section");

sections.forEach(section => {
    section.classList.add("reveal");
});

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    sections.forEach(section => {
        observer.observe(section);
    });
} else {
    sections.forEach(section => {
        section.classList.add("show");
    });
}

// 3. ACTIVE NAVIGATION LINK

const navigationLinks = document.querySelectorAll("nav ul a");

window.addEventListener("scroll", () => {
    let currentSection = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 130;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }
    });

    navigationLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }
    });
});

// 4. FOOTER YEAR

const footerText = document.querySelector("footer p");

if (footerText) {
    footerText.textContent =
        `© ${new Date().getFullYear()} Abinaya. All Rights Reserved.`;
}
