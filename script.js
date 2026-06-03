const form = document.getElementById("loginForm");

const email = document.getElementById("email");
const password = document.getElementById("password");

const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");

form.addEventListener("submit", function(e){

    e.preventDefault();

    emailError.textContent = "";
    passwordError.textContent = "";

    let valid = true;

    const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email.value)){

        emailError.textContent =
        "Please enter a valid email address.";

        valid = false;
    }

    if(password.value.length < 6){

        passwordError.textContent =
        "Password must be at least 6 characters.";

        valid = false;
    }

    if(valid){

        alert("Login Successful!");

        form.reset();

    }

});