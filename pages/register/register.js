import {
    getAllCustomers,
    getCustomerByEmail,
    addCustomer,
    setCustomers
} from '../../data/data.js';

import { initializeData } from '../../js/init.js';
import { saveCustomers } from '../../data/localStorage.js';

// Get HTML elements
const registerFormElement = document.querySelector('#register-form');

// Initialize app
const initApp = () => {
    initializeData();
    addEventListeners();
};

// Handle registration
const handleRegistration = (event) => {
    event.preventDefault();

    const customerName =
        registerFormElement.querySelector('#customer-name').value.trim();

    const billingAddress =
        registerFormElement.querySelector('#billing-address').value.trim();

    const email =
        registerFormElement.querySelector('#email').value.trim().toLowerCase();

    const mobile =
        registerFormElement.querySelector('#mobile').value.trim();

    const password =
        registerFormElement.querySelector('#password').value;

    const existingCustomer = getCustomerByEmail(email);

    if (existingCustomer) {
        displayRegisterError('This email address is already registered.');
        return;
    }

    const newCustomer = {
        customerName,
        billingAddress,
        email,
        mobile,
        password
    };

    const previousCustomers = [...getAllCustomers()];

    addCustomer(newCustomer);

    try {
        saveCustomers(getAllCustomers());
    } catch (error) {
        setCustomers(previousCustomers);

        console.error('Unable to save customer to Local Storage.', error);

        displayRegisterError(
            'Your account could not be saved. Please try again.'
        );

        return;
    }

    location.href = '../login/login.html';
};

// Display registration error
const displayRegisterError = (message) => {
    let errorMessage = registerFormElement.querySelector('.register-error');

    if (!errorMessage) {
        errorMessage = document.createElement('p');
        errorMessage.classList.add('register-error');
        errorMessage.setAttribute('role', 'alert');

        registerFormElement.prepend(errorMessage);
    }

    errorMessage.textContent = message;
};

// Add event listeners
const addEventListeners = () => {
    registerFormElement.addEventListener('submit', handleRegistration);
};

// Load HTML document
document.addEventListener('DOMContentLoaded', initApp);
