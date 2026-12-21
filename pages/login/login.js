
import {
    getCustomerByEmail
} from '../../data/data.js';

import { initializeData } from '../../js/init.js';

// Get HTML elements
const loginFormElement = document.querySelector('#login-form');

// Initialize app
const initApp = () => {
    initializeData();
    addEventListeners();
};

// Handle login
const handleLogin = (event) => {
    event.preventDefault();

    const email = loginFormElement.querySelector('#email').value.trim();
    const password = loginFormElement.querySelector('#password').value;

    const customer = getCustomerByEmail(email);

    if (!customer || customer.password !== password) {
        displayLoginError();
        return;
    }

    // Save logged-in customer ID
    localStorage.setItem('customerId', customer.id);

    // Get course ID from URL
    const courseId = location.search.split('=')[1];

    if (courseId) {
        location.href = `../booking/booking.html?courseId=${courseId}`;
        return;
    }

    location.href = '../my-page/my-page.html';
};

// Display login error
const displayLoginError = () => {
    let errorMessage = loginFormElement.querySelector('.error-message');

    if (!errorMessage) {
        errorMessage = document.createElement('p');
        errorMessage.classList.add('error-message');
        loginFormElement.appendChild(errorMessage);
    }

    errorMessage.textContent =
        'Invalid email or password. Please try again.';
};

// Add event listeners
const addEventListeners = () => {
    loginFormElement.addEventListener('submit', handleLogin);
};

// Load HTML document
document.addEventListener('DOMContentLoaded', initApp);
