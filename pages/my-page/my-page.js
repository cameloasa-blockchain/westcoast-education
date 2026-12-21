import {
    getCustomer,
    getBookingsByCustomerId,
    getCourse
} from '../../data/data.js';

import { handleLogout,
        displayCustomerProfile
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

        const article = document.createElement('article');
        article.classList.add('card');

        const title = document.createElement('h3');
        title.textContent = course.title;

        const courseNumber = document.createElement('p');
        courseNumber.textContent =
            `Course number: ${course.courseNumber}`;

        const duration = document.createElement('p');
        duration.textContent = `Duration: ${course.months} months`;

        const mode = document.createElement('p');
        mode.textContent = `Booking mode: ${
            booking.bookingMode === 'classroom'
                ? 'Classroom'
                : 'Distance'
        }`;

        article.append(title, courseNumber, duration, mode);
        bookingsListElement.appendChild(article);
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
