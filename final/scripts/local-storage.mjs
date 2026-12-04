let firstName = window.localStorage.getItem('firstNameLs') || 0;
let lastName = window.localStorage.getItem('lastNameLs') || 0;

let ordersSent = window.localStorage.getItem('ordersSentLs') || 0;


export function displayBuyWelcome(welcomeId) {
    const welcome = document.querySelector(`#${welcomeId}`);
    if (firstName == 0) {
        welcome.innerHTML == `Welcome!`;
    } else {
        welcome.innerHTML == `Welcome Back ${firstName} ${lastName}!`
    }
}