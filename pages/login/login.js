import {
    getCustomerByEmail,
    getAdminByEmail
} from '../../data/data.js';

import {displayErrorMessage} from '../../js/scripts.js'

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

    // Check admin credentials
    const admin = getAdminByEmail(email);

    if (admin && admin.password === password) {
        localStorage.removeItem('customerId');
        localStorage.setItem('userRole', admin.role);

        location.href = '../administration/administration.html';
        return;
    }

    // Check customer credentials
    const customer = getCustomerByEmail(email);

    if (!customer || customer.password !== password) {
        displayLoginError();
        return;
    }

    // Save logged-in customer information
    localStorage.setItem('customerId', customer.id);
    localStorage.setItem('userRole', customer.role);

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
    displayErrorMessage(
        loginFormElement,
        'error-message',
        'Invalid email or password. Please try again.'
    );
};

// Add event listeners
const addEventListeners = () => {
    loginFormElement.addEventListener('submit', handleLogin);
};

// Load HTML document
document.addEventListener('DOMContentLoaded', initApp);
