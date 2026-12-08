// Login Session Check

function checkLogin() {

    const loggedInRole = sessionStorage.getItem("loggedInRole");

    if (loggedInRole !== "doctor") {
        window.location.replace("login.html");
    }

}

window.addEventListener("pageshow", checkLogin);

checkLogin();

// ==================================
// 1. SIDEBAR NAVIGATION
// ==================================

const menuLinks = document.querySelectorAll(
    ".doctor-sidebar nav a"
);

const sections = document.querySelectorAll(
    "#doctor-dashboard, #patient-queue"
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

            // Update active menu
            menuLinks.forEach(function(item) {
                item.classList.remove("active");
            });

            this.classList.add("active");
        }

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


// ==================================
// 3. PATIENT QUEUE
// ==================================

const doctorPatientList = document.getElementById("doctorPatientList");

// Get registered patients from Local Storage
const patients = JSON.parse(localStorage.getItem("patients")) || [];

// Check whether patients are available
if (patients.length === 0) {

    doctorPatientList.innerHTML = `
        <tr>
            <td colspan="4">No patients registered yet.</td>
        </tr>
    `;

} else {

    // Display patient details
    patients.forEach(function(patient) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${patient.name}</td>
            <td>${patient.age}</td>
            <td>${patient.gender}</td>
            <td>${patient.phone}</td>
        `;

        doctorPatientList.appendChild(row);

    });

}
