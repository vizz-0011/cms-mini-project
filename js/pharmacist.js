// Login Session Check

function checkLogin() {

    const loggedInRole = sessionStorage.getItem("loggedInRole");

    if (loggedInRole !== "pharmacist") {
        window.location.replace("login.html");
    }

}

window.addEventListener("pageshow", checkLogin);

checkLogin();



/* ==================================
   1. SIDEBAR NAVIGATION
================================== */

const menuLinks = document.querySelectorAll(
    ".pharmacist-sidebar nav a"
);

const sections = document.querySelectorAll(
    "#pharmacist-dashboard, #medicine-inventory"
);

menuLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        const target = this.dataset.section;

        // Hide all sections
        sections.forEach(function(section) {
            section.hidden = true;
        });

        // Show selected section
        const selectedSection = document.getElementById(target);

        if (selectedSection) {
            selectedSection.hidden = false;
        }

        // Update active sidebar menu
        menuLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});


// Logout Functionality

const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", function(event) {

    event.preventDefault();

    // Clear login session
    sessionStorage.removeItem("loggedInRole");

    // Redirect to login page
    window.location.replace("login.html");

});