import {
    getCustomer,
    getBookingsByCustomerId,
    getCourse
} from '../../data/data.js';

import { handleLogout,
        displayCustomerProfile,
        createBookingCard
} from '../../js/scripts.js';

import { initializeData } from '../../js/init.js';

// Get HTML elements
const customerProfileElement =
    document.querySelector('#customer-profile');

const bookingsListElement =
    document.querySelector('#bookings-list');

const logoutButtonElement =
    document.querySelector('#logout-button');

// Initialize app
const initApp = () => {
    initializeData();

    const customerId = localStorage.getItem('customerId');
    const customer = getCustomer(customerId);

    if (!customer) {
        location.href = '../login/login.html';
        return;
    }

    displayCustomerProfile(customer, customerProfileElement);
    displayCustomerBookings(customer.id);
    addEventListeners();
};

// Display customer bookings
const displayCustomerBookings = (customerId) => {
    const customerBookings = getBookingsByCustomerId(customerId);

    if (customerBookings.length === 0) {
        const message = document.createElement('p');
        message.textContent = 'You have no bookings yet.';

        bookingsListElement.appendChild(message);
        return;
    }

    customerBookings.forEach((booking) => {
        const course = getCourse(booking.courseId);

        if (!course) {
            return;
        }

        const bookingCard = createBookingCard(booking, course);
        bookingsListElement.appendChild(bookingCard);
    });
};

// Add event listeners
const addEventListeners = () => {
    logoutButtonElement.addEventListener('click', () => {
        handleLogout('../login/login.html');
    });
};

// Load HTML document
document.addEventListener('DOMContentLoaded', initApp);
