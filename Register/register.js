document.getElementById("registerForm").addEventListener("submit", function (e) {

    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let mobile = document.getElementById("mobile").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if (name === "" || email === "" || mobile === "" || password === "" || confirmPassword === "") {
        alert("Please fill all fields!");
        return;
    }

    if (password !== confirmPassword) {
        alert("Password and Confirm Password do not match!");
        return;
    }

    alert("Registration Successful!");

    // Login Page par redirect
    window.location.href = "../login/login.html";

});