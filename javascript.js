const email = document.querySelector('.email');
const country = document.querySelector('.country');
const postalCode = document.querySelector('.postal-code');
const password = document.querySelector('.password');
const passwordConfirmation = document.querySelector('.password-confirmation');
const submit = document.querySelector('.submit');
const form = document.querySelector('.input-data');
const errorMsg = document.querySelector('.error-message');

email.addEventListener("blur", (event) => {
    if(email.validity.valueMissing) {
        errorMsg.textContent = "Email is required";
        console.log(email.validity);
    } else if (email.validity.typeMismatch) {
        errorMsg.textContent = "Submit a valid email";
    } else {
        errorMsg.textContent = "";
    }
})

country.addEventListener("blur", (event) => {
    if(country.validity.valueMissing) {
        errorMsg.textContent = "country is required";
    } else {
        errorMsg.textContent = "";
    }
})

postalCode.addEventListener("blur", (event) => {
    if(postalCode.validity.valueMissing) {
        errorMsg.textContent = "postalCode is required";
    } else if (postalCode.validity.typeMismatch) {
        errorMsg.textContent = "Not a valid postalCode";
    } else {
        errorMsg.textContent = "";
    }
})

password.addEventListener("blur", (event) => {
    if(password.validity.valueMissing) {
        errorMsg.textContent = "password is required";
    } else if (password.validity.tooShort) {
        errorMsg.textContent = "Password is not long enough";
    } else {
        errorMsg.textContent = "";
    }
})

passwordConfirmation.addEventListener("blur", (event) => {
    if(passwordConfirmation.validity.valueMissing) {
        errorMsg.textContent = "passwordConfirmation is required";
    } else if (password.value !== passwordConfirmation.value) {
        console.log(password.validity);
        errorMsg.textContent = "Passwords do not match";
    } else {
        errorMsg.textContent = "";
    }
})

submit.addEventListener("click", (event) => {
    if (!form.checkValidity()) {
        alert("not valid")
    } else {
        alert("Form validated");
    }
})