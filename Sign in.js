function getElement(id) {
    return document.getElementById(id);
}

// Change role
let roles = document.querySelectorAll('input[name="role"]');

roles.forEach(function (r) {

    r.addEventListener('change', function () {

        let selectedRole = document.querySelector('input[name="role"]:checked').value;

        getElement('hint').textContent = "Enter your details to continue.";
        getElement('go').textContent = "Sign in";
        getElement('ok').hidden = true;

    });

});


// Show and hide password
getElement('eye').addEventListener('click', function () {

    let password = getElement('pw');

    if (password.type === "password") {

        password.type = "text";
        getElement('eye').textContent = "Hide";

    } else {

        password.type = "password";
        getElement('eye').textContent = "Show";

    }

});


// Show error messages
function setError(input, error, message) {

    error.textContent = message;

    if (message !== "") {
        input.setAttribute('aria-invalid', 'true');
    } else {
        input.setAttribute('aria-invalid', 'false');
    }

}


// Form submit


getElement('f').addEventListener('submit', function (e) {

    e.preventDefault();

    let email = getElement('email').value.trim();
    let password = getElement('pw').value;

    // Check email
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let validEmail = emailPattern.test(email);

    if (validEmail) {
        setError(getElement('email'), getElement('e1'), "");
    } else {
        setError(getElement('email'), getElement('e1'), "Enter a valid email");
    }

    // Check password
    if (password.length >= 6) {
        setError(getElement('pw'), getElement('e2'), "");
    } else {
        setError(getElement('pw'), getElement('e2'), "Password must be at least 6 characters");
    }

    // Check inputs
    if (validEmail && password.length >= 6) {

        let selectedRole = document.querySelector('input[name="role"]:checked').value;

        let user = {
            email: email,
            role: selectedRole
        };

        sessionStorage.setItem("loggedInUser", JSON.stringify(user));

        getElement('ok').hidden = false;

        if (selectedRole === "student") {

            getElement('ok').textContent = "Signed in as a student. Redirecting...";

            setTimeout(function () {
                window.location.href = "studentdashboard.html";
            }, 1000);

        }

        else if (selectedRole === "instructor") {

            getElement('ok').textContent = "Signed in as an instructor. Redirecting...";

            setTimeout(function () {
                window.location.href = "Instructordashboard.html";
            }, 1000);

        }

    } else {

        getElement('ok').hidden = true;

    }

});




