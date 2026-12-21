import {
    getCourse,
    getCustomer,
    getAllBookings,
    addBooking,
    setBookings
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

    const customerId = localStorage.getItem('customerId');
    const customer = getCustomer(customerId);

    if (!customer) {
        const courseId = location.search.split('=')[1];
        location.href = `../login/login.html?courseId=${courseId}`;
        return;
    }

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

    if (!selectedMode) {
        return;
    }

    const bookingMode = selectedMode.value;

    const courseId = location.search.split('=')[1];

    const newBooking = {
        courseId: +courseId,
        customerId: customer.id,
        bookingMode
    };

    const previousBookings = [...getAllBookings()];
    addBooking(newBooking);

    try {
        saveBookings(getAllBookings());
    } catch (error) {
        setBookings(previousBookings);
        console.error('Unable to save booking to Local Storage.', error);
        displayBookingError();
        return;
    }

    displayBookingConfirmation(getCourse(courseId), bookingMode);
};

// Display booking save error
const displayBookingError = () => {
    let errorMessage = bookingFormElement.querySelector('.booking-error');

    if (!errorMessage) {
        errorMessage = document.createElement('p');
        errorMessage.classList.add('booking-error');
        errorMessage.setAttribute('role', 'alert');
        bookingFormElement.prepend(errorMessage);
    }

    errorMessage.textContent =
        'Your booking could not be saved. Please try again.';
};

// Display booking confirmation
const displayBookingConfirmation = (course, bookingMode) => {
    bookingFormElement.hidden = true;

    const confirmationMessage = document.createElement('div');
    confirmationMessage.classList.add('booking-confirmation');

    const title = document.createElement('h2');
    title.textContent = 'Booking confirmed!';

    const message = document.createElement('p');
    message.textContent =
        'Your booking has been successfully saved.';

    const courseTitle = document.createElement('h3');
    courseTitle.textContent = course.title;

    const courseNumber = document.createElement('p');
    courseNumber.textContent = `Course number: ${course.courseNumber}`;

    const duration = document.createElement('p');
    duration.textContent = `Duration: ${course.months} months`;

    const mode = document.createElement('p');
    mode.textContent = `Booking mode: ${
        bookingMode === 'classroom' ? 'Classroom' : 'Distance'
    }`;

    const coursesLink = document.createElement('a');
    coursesLink.href = '../courses/courses.html';
    coursesLink.classList.add('btn');
    coursesLink.textContent = 'Explore more courses';

    const myPageLink = document.createElement('a');
    myPageLink.href = '../my-page/my-page.html';
    myPageLink.classList.add('btn');
    myPageLink.textContent = 'Go to My Page';

    confirmationMessage.append(
        title,
        message,
        courseTitle,
        courseNumber,
        duration,
        mode,
        coursesLink,
        myPageLink
    );

    bookingFormElement.after(confirmationMessage);
};

// Add event listeners
const addEventListeners = () => {
    bookingFormElement.addEventListener('submit', handleBooking);
};

// Load HTML document
document.addEventListener('DOMContentLoaded', initApp);
