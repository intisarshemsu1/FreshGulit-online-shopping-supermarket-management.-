
"use strict";

const loginForm = document.getElementById("admin-login-form");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const username = document.getElementById("admin-username").value.trim();
        const password = document.getElementById("admin-password").value;
        const message = document.getElementById("login-message");

        const correctUsername = "admin";
        const correctPassword = "admin123";

        if (username === correctUsername &&
            password === correctPassword) {

            sessionStorage.setItem(
                "freshGulitAdminLoggedIn",
                "true"
            );

            window.location.href = "admin.html";

        } else {

            message.textContent =
                "Incorrect username or password!";

        }

    });

}
