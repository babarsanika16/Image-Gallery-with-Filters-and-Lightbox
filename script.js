const form = document.getElementById("signup");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirm");

const successMessage = document.getElementById("success-message");

// Validation rules
const rules = {
    name: function(value) {
        return /^[A-Za-z ]{2,60}$/.test(value.trim())
            ? ""
            : "Enter a name with 2 to 60 letters.";
    },

    email: function(value) {
        return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value)
            ? ""
            : "Enter a valid email address.";
    },

    password: function(value) {
        return value.length >= 10 && /\d/.test(value)
            ? ""
            : "Password must have 10 characters and a number.";
    },

    confirm: function(value) {
        return value === passwordInput.value
            ? ""
            : "Passwords do not match.";
    }
};

// Check individual field
function check(input) {

    const message = rules[input.name](input.value);

    const error = document.getElementById(
        input.name + "-error"
    );

    error.textContent = message;

    input.setAttribute(
        "aria-invalid",
        message ? "true" : "false"
    );

    input.setAttribute(
        "aria-describedby",
        input.name + "-error"
    );

    return message === "";
}

// Validate when leaving a field
const inputs = [
    nameInput,
    emailInput,
    passwordInput,
    confirmInput
];

inputs.forEach(function(input) {

    input.addEventListener("blur", function() {
        check(input);
    });

    input.addEventListener("input", function() {

        successMessage.textContent = "";

        if (input.getAttribute("aria-invalid") === "true") {
            check(input);
        }

        // Update confirm password if password changes
        if (input === passwordInput &&
            confirmInput.value !== "") {
            check(confirmInput);
        }

    });

});

// Password strength meter
passwordInput.addEventListener("input", function() {

    const password = passwordInput.value;

    const strengthFill = document.getElementById("strength-fill");
    const strengthText = document.getElementById("strength-text");

    let score = 0;

    if (password.length >= 10) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    const levels = [
        { width: "0%", text: "Password strength" },
        { width: "20%", text: "Very Weak" },
        { width: "40%", text: "Weak" },
        { width: "60%", text: "Medium" },
        { width: "80%", text: "Strong" },
        { width: "100%", text: "Very Strong" }
    ];

    strengthFill.style.width = levels[score].width;
    strengthText.textContent = levels[score].text;

    const colors = [
        "#eeeeee",
        "#e63946",
        "#ff7043",
        "#ffc107",
        "#4caf50",
        "#168a45"
    ];

    strengthFill.style.backgroundColor = colors[score];

});

// Submit form
form.addEventListener("submit", function(event) {

    event.preventDefault();

    successMessage.textContent = "";

    let firstInvalid = null;

    inputs.forEach(function(input) {

        const isValid = check(input);

        if (!isValid && firstInvalid === null) {
            firstInvalid = input;
        }

    });

    if (firstInvalid) {

        firstInvalid.focus();

    } else {

        successMessage.textContent =
            "Account created successfully!";

        form.reset();

        inputs.forEach(function(input) {
            input.setAttribute("aria-invalid", "false");
        });

        document.getElementById("strength-fill").style.width = "0%";

        document.getElementById("strength-text").textContent =
            "Password strength";

    }

});