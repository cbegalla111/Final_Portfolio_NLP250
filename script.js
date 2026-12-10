const themeButton = document.querySelector("#theme-toggle");
const themeKey = "portfolio-theme";

function setTheme(isDark) {
    document.body.classList.toggle("dark-mode", isDark);
    themeButton.setAttribute("aria-pressed", String(isDark));
}

let savedTheme;
try {
    savedTheme = localStorage.getItem(themeKey);
} catch {
    // The toggle still works when browser storage is unavailable.
}

setTheme(savedTheme === "dark");
themeButton.hidden = false;

themeButton.addEventListener("click", () => {
    const isDark = !document.body.classList.contains("dark-mode");
    setTheme(isDark);
    try {
        localStorage.setItem(themeKey, isDark ? "dark" : "light");
    } catch {
        // Keep the current page in the selected theme.
    }
});

const menuButton = document.querySelector("#menu-toggle");
const navigation = document.querySelector("#site-nav");
const mobileLayout = matchMedia("(max-width: 48rem)");

function setMenu(isOpen) {
    menuButton.setAttribute("aria-expanded", String(isOpen));
    navigation.dataset.collapsed = String(!isOpen);
}

function updateLayout() {
    menuButton.hidden = !mobileLayout.matches;
    if (mobileLayout.matches && navigation.contains(document.activeElement)) {
        menuButton.focus();
    }
    setMenu(!mobileLayout.matches);
}

updateLayout();
mobileLayout.addEventListener("change", updateLayout);

menuButton.addEventListener("click", () => {
    setMenu(menuButton.getAttribute("aria-expanded") !== "true");
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobileLayout.matches &&
        menuButton.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        menuButton.focus();
    }
});

const filters = document.querySelector("#project-filters");

if (filters) {
    const buttons = filters.querySelectorAll("button");
    const projects = document.querySelectorAll(".project");
    const status = document.querySelector("#filter-status");
    filters.hidden = false;

    filters.addEventListener("click", (event) => {
        const selected = event.target.closest("button");
        if (!selected) return;

        buttons.forEach((button) => {
            button.setAttribute("aria-pressed", String(button === selected));
        });

        const category = selected.dataset.filter;
        let visibleCount = 0;
        projects.forEach((project) => {
            const categories = project.dataset.category.split(" ");
            const matches = category === "all" || categories.includes(category);
            project.hidden = !matches;
            if (matches) visibleCount++;
        });

        status.textContent = `Showing ${visibleCount} of ${projects.length} projects.`;
    });
}
