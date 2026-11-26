const form = document.getElementById("registrationForm");
const submitBtn = document.getElementById("submitBtn");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("mail");
const contactInput = document.getElementById("contact");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmpassword");
const degreeSelect = document.getElementById("degree");
const termsCheckbox = document.getElementById("terms");

const nameCount = document.getElementById("nameCount");
const degreePreview = document.getElementById("degreePreview");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const contactError = document.getElementById("contactError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");
const degreeError = document.getElementById("degreeError");
const termsError = document.getElementById("termsError");

const statusBox = document.getElementById("status");
const resultBox = document.getElementById("resultBox");
const successCounter = document.getElementById("successCounter");

let successfulRegistrations = 0;

function escapeHTML(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}

// Part B.1: Submit button click event
submitBtn.addEventListener("click", () => {
    console.log("Register Now button clicked.");
});

// Part B.2: Full Name input event + live error clearing
nameInput.addEventListener("input", () => {
    const length = nameInput.value.length;
    nameCount.textContent = `${length} ${length === 1 ? "character" : "characters"}`;

    if (nameInput.value.trim().length >= 3) {
        nameError.textContent = "";
    }
});

// Clear individual field errors as the user corrects inputs
emailInput.addEventListener("input", () => {
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
        emailError.textContent = "";
    }
});

contactInput.addEventListener("input", () => {
    if (/^\d{11}$/.test(contactInput.value.trim())) {
        contactError.textContent = "";
    }
});

passwordInput.addEventListener("input", () => {
    if (passwordInput.value.length >= 8) {
        passwordError.textContent = "";
    }
    if (
        confirmPasswordInput.value.length > 0 &&
        passwordInput.value === confirmPasswordInput.value
    ) {
        confirmPasswordError.textContent = "";
    }
});

confirmPasswordInput.addEventListener("input", () => {
    if (
        confirmPasswordInput.value.length > 0 &&
        passwordInput.value === confirmPasswordInput.value
    ) {
        confirmPasswordError.textContent = "";
    }
});

// Part B.3: Degree Program change event + live error clearing
degreeSelect.addEventListener("change", () => {
    const selected = degreeSelect.value;
    degreePreview.textContent = selected
        ? `Selected Program: ${selected}`
        : "Selected Program: None";

    if (selected !== "") {
        degreeError.textContent = "";
    }
});

termsCheckbox.addEventListener("change", () => {
    if (termsCheckbox.checked) {
        termsError.textContent = "";
    }
});

// Part B.4, C & D: Form submit event, validation, and dynamic feedback
form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const contact = contactInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;
    const degree = degreeSelect.value;
    const agreedToTerms = termsCheckbox.checked;

    let isValid = true;

    // Full Name: non-empty and at least 3 characters
    if (name.length < 3) {
        nameError.textContent = "Full name must be at least 3 characters long.";
        isValid = false;
    } else {
        nameError.textContent = "";
    }
t
    if (!email) {
        emailError.textContent = "Registration email is required.";
        isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        emailError.textContent = "Please enter a valid email address.";
        isValid = false;
    } else {
        emailError.textContent = "";
    }

    if (!/^\d{11}$/.test(contact)) {
        contactError.textContent = "Phone number must contain exactly 11 digits.";
        isValid = false;
    } else {
        contactError.textContent = "";
    }

    if (password.length < 8) {
        passwordError.textContent = "Password must be at least 8 characters long.";
        isValid = false;
    }else{
        passwordError.textContent = "";
    }
    if(!confirmPassword) {
        confirmPasswordError.textContent = "Please confirm your password.";
        isValid = false;
    }else if (password !== confirmPassword) {
        confirmPasswordError.textContent = "Passwords do not match.";
        isValid = false;
    } 
    else {
        confirmPasswordError.textContent = "";
    }

    





    if (!degree) {
        degreeError.textContent = "Please select a degree program.";
        isValid = false;
    } else {
        degreeError.textContent = "";
    }

  
    if (!agreedToTerms) {
        termsError.textContent = "You must agree to the Terms and Conditions.";
        isValid = false;
    } 
    
    
    else{
        termsError.textContent = "";
    }

    statusBox.classList.remove("error", "success");

    if(!isValid){
        statusBox.classList.add("error");
        statusBox.textContent = "Registration failed: Please fix the highlighted errors.";
        resultBox.innerHTML = "";
        return;
    }

    successfulRegistrations += 1;
    successCounter.textContent = `Successful Registrations: ${successfulRegistrations}`;

    statusBox.classList.add("success");
    statusBox.textContent = "Registration successful! Your application has been recorded.";

    resultBox.innerHTML = `
        <h2>Registration Summary</h2>
        <p><strong>Full Name:</strong> ${escapeHTML(name)}</p>
        <p><strong>Email:</strong> ${escapeHTML(email)}</p>
        <p><strong>Degree Program:</strong> ${escapeHTML(degree)}</p>
    `;
});
