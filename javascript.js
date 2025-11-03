const email = document.querySelector('.email');
const country = document.querySelector('.country');
const postalCode = document.querySelector('.postal-code');
const password = document.querySelector('.password');
const passwordConfirmation = document.querySelector('.password-confirmation');
const submit = document.querySelector('.submit');

email.addEventListener("blur", (event) => {
    console.log(email.validity);
    
})