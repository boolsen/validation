const email = document.querySelector('.email');
const country = document.querySelector('.country');
const postalCode = document.querySelector('.postal-code');
const password = document.querySelector('.password');
const passwordConfirmation = document.querySelector('.password-confirmation');
const submit = document.querySelector('.submit');

email.addEventListener("blur", (event) => {
    if(email.validity.valueMissing) {
        email.setCustomValidity("Email is required")
    } else if (email.validity.typeMismatch) {
        email.setCustomValidity("Not a valid email");
    } else {
        email.setCustomValidity("");
    }
})

country.addEventListener("blur", (event) => {
    if(country.validity.valueMissing) {
        country.setCustomValidity("country is required")
    } else {
        country.setCustomValidity("");
    }
})

postalCode.addEventListener("blur", (event) => {
    if(postalCode.validity.valueMissing) {
        postalCode.setCustomValidity("postalCode is required")
    } else if (postalCode.validity.typeMismatch) {
        postalCode.setCustomValidity("Not a valid postalCode");
    } else {
        postalCode.setCustomValidity("");
    }
})

password.addEventListener("blur", (event) => {
    if(password.validity.valueMissing) {
        password.setCustomValidity("password is required")
    } else if (password.validity.tooShort) {
        password.setCustomValidity("Password is not long enough");
    } else {
        password.setCustomValidity("");
    }
})

passwordConfirmation.addEventListener("blur", (event) => {
    if(passwordConfirmation.validity.valueMissing) {
        passwordConfirmation.setCustomValidity("passwordConfirmation is required")
    } else if (password.value !== passwordConfirmation.value) {
        console.log(password.validity);
        passwordConfirmation.setCustomValidity("Passwords do not match");
    } else {
        passwordConfirmation.setCustomValidity("");
    }
})