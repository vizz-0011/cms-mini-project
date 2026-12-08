
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const role = document.getElementById("role").value;
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    // Login details
    const user = {

        receptionist: {
            username: "reception",
            password: "rec123"
        },

        doctor: {
            username: "doctor",
            password: "doc123"
        },

        pharmacist: {
            username: "pharmacist",
            password: "pharma123"
        },

        labtechnician: {
            username: "labtechnician",
            password: "lab123"
        }

    };

    // Dashboard page mapping
    const dashboardPages = {

        receptionist: "receptionist.html",
        doctor: "doctor.html",
        pharmacist: "pharmacist.html",
        labtechnician: "labtechnician.html"

    };

    // Check login
    if (
        user[role] &&
        user[role].username === username &&
        user[role].password === password
    ) {

        sessionStorage.setItem("loggedInRole", role);

        alert("Login Successfully!");

        // Replace login page with dashboard
        window.location.replace(dashboardPages[role]);

    } else {

        alert("Invalid username and password!");

    }

});
