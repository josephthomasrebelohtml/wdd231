let firstName = window.localStorage.getItem('firstNameLs') || 0;
let lastName = window.localStorage.getItem('lastNameLs') || 0;

let ordersSent = window.localStorage.getItem('ordersSentLs') || 0;


export function displayBuyWelcome(welcomeId) {
    const welcome = document.querySelector(`#${welcomeId}`);
    if (firstName == 0) {
        welcome.innerHTML = `Welcome!`;
    } else {
        welcome.innerHTML = `Welcome Back ${firstName} ${lastName}!`
    }
}

export function setNameLocalStorage(firstName, lastName) {
    if (firstName != '') {
        localStorage.setItem('firstNameLs', firstName);
        localStorage.setItem('lastNameLs', lastName);
    }
}

export function setOrdersSent() {
    ordersSent++;
    localStorage.setItem('ordersSentLs', ordersSent);
}

export function displayOrders(ordersId) {
    if (ordersSent == 1) {
        document.querySelector(`#${ordersId}`).innerHTML = 'Thank You For Your 1st Order!'
    } else {
        document.querySelector(`#${ordersId}`).innerHTML = 'Thank You For Your Continued Support!';
    }
}