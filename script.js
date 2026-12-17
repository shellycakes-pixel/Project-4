// ==============================
// CAFÉ CATEGORY FILTER
// ==============================

// Adapted from Professor Christopher Stein's filtering tutorial:
// https://openlab.bmcc.cuny.edu/mmp-240-info/interactive/filtering/

const cafeFilters = document.querySelector("#cafe-filters");
const filterButtons = document.querySelectorAll(".filter-buttons button");
const cafeCards = document.querySelectorAll(".cafe-card");
const filterStatus = document.querySelector("#filter-status");

if (cafeFilters && filterStatus) {

    cafeFilters.hidden = false;

    filterButtons.forEach((button) => {

        button.addEventListener("click", () => {

            const selectedCategory = button.dataset.filter;
            let visibleCount = 0;

            // Identify the selected filter button

            filterButtons.forEach((item) => {

                item.setAttribute(
                    "aria-pressed",
                    String(item === button)
                );

            });

            // Show or hide cafés based on their category

            cafeCards.forEach((card) => {

                const matchesCategory =
                    selectedCategory === "all" ||
                    selectedCategory === card.dataset.category;

                card.hidden = !matchesCategory;

                if (matchesCategory) {
                    visibleCount++;
                }

            });

            // Update the number of visible cafés

            filterStatus.textContent =
                `Showing ${visibleCount} cafés`;

        });

    });

}


// ==============================
// RESPONSIVE MOBILE NAVIGATION
// ==============================

const menuButton = document.querySelector(".menu-toggle");
const navigationLinks = document.querySelector("#nav-links");
const wideScreen = window.matchMedia("(min-width: 48rem)");

if (menuButton && navigationLinks) {

    // Adjust navigation when the screen width changes

    function updateNavigation() {

        menuButton.hidden = wideScreen.matches;
        navigationLinks.hidden = !wideScreen.matches;

        menuButton.setAttribute("aria-expanded", "false");

    }

    // Open and close the mobile menu

    menuButton.addEventListener("click", () => {

        const isExpanded =
            menuButton.getAttribute("aria-expanded") === "true";

        navigationLinks.hidden = isExpanded;

        menuButton.setAttribute(
            "aria-expanded",
            String(!isExpanded)
        );

    });

    // Allow keyboard users to close the menu with Escape

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape" &&
            menuButton.getAttribute("aria-expanded") === "true") {

            navigationLinks.hidden = true;
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.focus();

        }

    });

    wideScreen.addEventListener("change", updateNavigation);

    updateNavigation();

}