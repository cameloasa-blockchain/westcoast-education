import {
    getCustomerByEmail,
    getCustomer
} from '../../data/data.js';

import { initializeData } from '../../js/init.js';

// Get HTML elements
const loginFormElement = document.querySelector('#login-form');
const loginSectionElement = document.querySelector('.login-section');

// Initialize app
const initApp = () => {
    initializeData();
    displayLogoutButton();
    addEventListeners();
};

// Display logout button for authenticated customer
const displayLogoutButton = () => {
    const customerId = localStorage.getItem('customerId');
    const customer = getCustomer(customerId);

    if (customer) {
        createLogoutButton();
    }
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

    location.href = '../courses/courses.html';
};

// Display login error
const displayLoginError = () => {
    let errorMessage = loginFormElement.querySelector('.error-message');

    if (!errorMessage) {
        errorMessage = document.createElement('p');
        errorMessage.classList.add('error-message');
        loginFormElement.appendChild(errorMessage);
    }

    errorMessage.textContent = 'Invalid email or password. Please try again.';
};

// Create logout button
const createLogoutButton = () => {
    const button = document.createElement('button');
    button.type = 'button';
    button.classList.add('btn','btn-logout');
    button.textContent = 'Log Out';

    button.addEventListener('click', handleLogout);

    loginSectionElement.appendChild(button);
};

// Handle logout
const handleLogout = () => {
    localStorage.removeItem('customerId');
    location.reload();
};

// Add event listeners
const addEventListeners = () => {
    loginFormElement.addEventListener('submit', handleLogin);
};

// Load HTML document
document.addEventListener('DOMContentLoaded', initApp);
