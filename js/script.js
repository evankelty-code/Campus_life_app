
// CampusConnect JavaScript functionality

// Light and dark mode functionality
const themeToggle = document.getElementById("theme-toggle");

// Retrieve the user's saved theme preference
const savedTheme = localStorage.getItem("theme") || "light";

// Apply the saved theme when the page loads
document.documentElement.setAttribute("data-bs-theme", savedTheme);

// Update the theme button text
function updateThemeButton(theme) {
    if (themeToggle) {
        if (theme === "dark") {
            themeToggle.textContent = "Light Mode";
        } else {
            themeToggle.textContent = "Dark Mode";
        }

        themeToggle.setAttribute(
            "aria-pressed", theme === "dark"
        );
    }
}

// Set the initial button text
updateThemeButton(savedTheme);

// Switch between light and dark mode
if (themeToggle) {
    themeToggle.addEventListener("click", function () {

        const currentTheme = document.documentElement.getAttribute(
            "data-bs-theme"
        );

        const newTheme = currentTheme === "dark" ? "light" : "dark";

        // Apply the new theme
        document.documentElement.setAttribute(
            "data-bs-theme", newTheme
        );

        // Save the user's preference
        localStorage.setItem("theme", newTheme);

        // Update the button text
        updateThemeButton(newTheme);
    });
}
