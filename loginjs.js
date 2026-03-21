const form = document.getElementById("loginForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const correctEmail = "admin@gmail.com";
    const correctPassword = "123456";

    if (email === correctEmail && password === correctPassword) {
        alert("Login successful!");
        localStorage.setItem("email", email); 

        window.location.href = "menu.html"
    } else {
        alert("Invalid email or password.");
    }
});
