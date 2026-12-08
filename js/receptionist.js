// Login Session Check

function checkLogin() {

    const loggedInRole = sessionStorage.getItem("loggedInRole");

    if (loggedInRole !== "receptionist") {
        window.location.replace("login.html");
    }

}

window.addEventListener("pageshow", checkLogin);

checkLogin();




// ==================================
// 1. SIDEBAR NAVIGATION
// ==================================

const menuLinks = document.querySelectorAll(
    ".receptionist-sidebar nav a"
);

const sections = document.querySelectorAll(
    "#dashboard-section, #register-patient"
);

menuLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        const target = this.dataset.section;

        // Hide all available sections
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


// ==================================
// 2. PATIENT NAME INPUT VALIDATION
// ==================================

const patientName = document.getElementById("patientName");

patientName.addEventListener("input", function() {

    // Remove numbers and unwanted characters
    this.value = this.value.replace(/[^A-Za-z .'-]/g, "");

});


// ==================================
// 3. PATIENT REGISTRATION
// ==================================

const patientForm = document.getElementById("patientForm");

patientForm.addEventListener("submit", function(event) {

    // Stop form from refreshing the page
    event.preventDefault();

    // Get values from the form
    const name = document.getElementById("patientName").value.trim();
    const age = Number(document.getElementById("patientAge").value);
    const gender = document.getElementById("patientGender").value;
    const phone = document.getElementById("patientPhone").value.trim();
    const address = document.getElementById("patientAddress").value.trim();


    // Validate patient name
    const namePattern = /^[A-Za-z][A-Za-z .'-]*$/;

    if (!namePattern.test(name)) {
        alert("Please enter a valid patient name.");
        return;
    }


    // Validate age
    if (age < 1 || age > 120) {
        alert("Age must be between 1 and 120.");
        return;
    }


    // Validate gender
    if (gender === "") {
        alert("Please select patient gender.");
        return;
    }


    // Validate phone number
    const phonePattern = /^[0-9]{10}$/;

    if (!phonePattern.test(phone)) {
        alert("Phone number must contain exactly 10 digits.");
        return;
    }


    // Validate address
    if (address === "") {
        alert("Please enter patient address.");
        return;
    }


    // Create patient object
    const patient = {
        name: name,
        age: age,
        gender: gender,
        phone: phone,
        address: address
    };


    // Get existing patients from Local Storage
    let patients = JSON.parse(localStorage.getItem("patients")) || [];


    // Check duplicate phone number
    const duplicate = patients.some(function(item) {
        return item.phone === phone;
    });

    if (duplicate) {
        alert("This phone number is already registered!");
        return;
    }


    // Add new patient
    patients.push(patient);


    // Save patients in Local Storage
    localStorage.setItem("patients", JSON.stringify(patients));


    // Success message
    alert("Patient registered successfully!");


    // Clear the form
    patientForm.reset();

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