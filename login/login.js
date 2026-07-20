document.getElementById("loginForm").addEventListener("submit", function (e) {

    e.preventDefault();

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (email === "" || password === "") {
        alert("Please fill all fields!");
        return;
    }

    // Dummy Login
    if (email === "admin@gmail.com" && password === "123456") {
        alert("Login Successful!");

        window.location.href = "dashboard.html";
    } else {
        alert("Invalid Email or Password!");
    }

});