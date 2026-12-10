const themeButton = document.querySelector("#theme-button");
const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#main-nav");
const mobileScreen = window.matchMedia("(max-width: 760px)");

function applyTheme(isDark) {
    document.body.classList.toggle("dark-mode", isDark);
    themeButton.setAttribute("aria-pressed", String(isDark));
}

// Load the saved theme when the visitor moves between pages.
try {
    const savedTheme = localStorage.getItem("portfolio-theme");
    applyTheme(savedTheme === "dark");
} catch {
    applyTheme(false);
}

themeButton.hidden = false;

themeButton.addEventListener("click", () => {
    const isDark = !document.body.classList.contains("dark-mode");
    applyTheme(isDark);

    try {
        localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
    } catch {
        // The theme still changes if browser storage is unavailable.
    }
});

function setMenu(isOpen) {
    navigation.classList.toggle("menu-closed", !isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
}

function updateMenuLayout() {
    menuButton.hidden = !mobileScreen.matches;
    setMenu(!mobileScreen.matches);
}

// Use the same breakpoint as the mobile navigation in style.css.
updateMenuLayout();
mobileScreen.addEventListener("change", updateMenuLayout);

menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    setMenu(!isOpen);
});

document.addEventListener("keydown", (event) => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";

    if (event.key === "Escape" && mobileScreen.matches && isOpen) {
        setMenu(false);
        menuButton.focus();
    }
});