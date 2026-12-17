import {
    getCourse,
    getCustomer,
    getAllBookings,
    addBooking
} from '../../data/data.js';

import { initializeData } from '../../js/init.js';

import {
    createCardContent,
    createCourseInfo
} from '../../js/scripts.js';

import { saveBookings } from '../../data/localStorage.js';

// Get HTML elements
const courseSummaryElement = document.querySelector('#course-summary');
const bookingFormElement = document.querySelector('#booking-form');
const bookingModesElement = document.querySelector('#booking-modes');
const backButtonElement = document.querySelector('#back-to-course-details');

// Initialize app
const initApp = () => {
    initializeData();

    const courseId = location.search.split('=')[1];
    const course = getCourse(courseId);

    if (!course) {
        location.href = '../courses/courses.html';
        return;
    }

    displayCourse(course);
    displayBookingModes(course.availableModes);
    setBackButtonUrl(course.id);
    addEventListeners();
};

// Display course information
const displayCourse = (course) => {
    const cardContent = createCardContent(course);
    const courseInfo = createCourseInfo(course);

    cardContent.appendChild(courseInfo);
    courseSummaryElement.appendChild(cardContent);
};

// Create booking mode option
const createBookingMode = (mode) => {
    const label = document.createElement('label');

    const input = document.createElement('input');
    input.type = 'radio';
    input.name = 'bookingMode';
    input.value = mode;
    input.required = true;

    const text = document.createElement('span');
    text.textContent = mode === 'classroom' ? 'Classroom' : 'Distance';

    label.appendChild(input);
    label.appendChild(text);

    return label;
};

// Display available booking modes
const displayBookingModes = (modes) => {
    modes.forEach((mode) => {
        const bookingMode = createBookingMode(mode);
        bookingModesElement.appendChild(bookingMode);
    });
};

// Set back button URL
const setBackButtonUrl = (courseId) => {
    backButtonElement.href =
        `../courses/details/course-details.html?courseId=${courseId}`;
};

// Handle booking form submission
const handleBooking = (event) => {
    event.preventDefault();

    const customerId = localStorage.getItem('customerId');
    const customer = getCustomer(customerId);

    if (!customer) {
        const courseId = location.search.split('=')[1];
        location.href = `../login/login.html?courseId=${courseId}`;
        return;
    }

    const selectedMode = bookingFormElement.querySelector(
    'input[name="bookingMode"]:checked'
    );

    const bookingMode = selectedMode.value;

    if (!bookingMode) {
        return;
    }

    const courseId = location.search.split('=')[1];

    const newBooking = {
        courseId: +courseId,
        customerId: customer.id,
        bookingMode
    };

    addBooking(newBooking);
    saveBookings(getAllBookings());

    displayBookingConfirmation();
};

// Display booking confirmation
const displayBookingConfirmation = () => {
    const message = document.createElement('p');
    message.textContent = 'Your booking has been confirmed!';
    message.classList.add('text-muted');

    bookingFormElement.after(message);

    bookingFormElement.querySelector('button').disabled = true;
};

// Add event listeners
const addEventListeners = () => {
    bookingFormElement.addEventListener('submit', handleBooking);
};

// Load HTML document
document.addEventListener('DOMContentLoaded', initApp);
