import {
    getAllCourses,
    addCourse,
    setCourses,
    getBookingsByCourseId,
    getCustomer
} from '../../data/data.js';

import { initializeData } from '../../js/init.js';

import {
    createCardContent,
    createCourseInfo,
    displayErrorMessage,
    displayCustomerProfile,
    handleLogout
} from '../../js/scripts.js';

import { saveCourses } from '../../data/localStorage.js';

// Get HTML elements
const courseFormElement = document.querySelector('#course-form');
const courseRegistrationsElement =
    document.querySelector('#course-registrations');
const logoutButtonElement = document.querySelector('#logout-button');

// Initialize app
const initApp = () => {
    initializeData();

    if (localStorage.getItem('userRole') !== 'admin') {
        location.href = '../login/login.html';
        return;
    }

    displayCourseRegistrations();
    addEventListeners();
};

// Calculate course end date
const calculateEndDate = (startDate, months) => {
    const date = new Date(`${startDate}T00:00:00`);
    const day = date.getDate();

    date.setDate(1);
    date.setMonth(date.getMonth() + months);

    const lastDay = new Date(
        date.getFullYear(),
        date.getMonth() + 1,
        0
    ).getDate();

    date.setDate(Math.min(day, lastDay));

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const endDay = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${endDay}`;
};

// Handle new course submission
const handleAddCourse = (event) => {
    event.preventDefault();

    const {
        courseNumber,
        title,
        description,
        months: monthsValue,
        price: priceValue,
        startDate,
        imageUrl: imageUrlValue
    } = Object.fromEntries(new FormData(courseFormElement));

    const months = Number(monthsValue);
    const price = Number(priceValue);
    const availableModes = ['classroom', 'distance'].filter(
        (mode) => courseFormElement.elements[mode].checked
    );

    if (availableModes.length === 0) {
        displayErrorMessage(
            courseFormElement,
            'course-error',
            'Please select at least one available course mode.'
        );
        return;
    }

    const imageUrl = imageUrlValue.trim() ||
        new URL('../../images/hero-background.webp', import.meta.url).href;

    const newCourse = {
        courseNumber: courseNumber.trim(),
        title: title.trim(),
        description: description.trim(),
        months,
        price,
        isPopular: courseFormElement.elements.isPopular.checked,
        availableModes,
        startDate,
        endDate: calculateEndDate(startDate, months),
        imageUrl
    };

    const previousCourses = [...getAllCourses()];
    addCourse(newCourse);

    try {
        saveCourses(getAllCourses());
    } catch (error) {
        setCourses(previousCourses);
        console.error('Unable to save course to Local Storage.', error);

        displayErrorMessage(
            courseFormElement,
            'course-error',
            'Your course could not be saved. Please try again.'
        );
        return;
    }

    const errorMessage = courseFormElement.querySelector('.course-error');

    if (errorMessage) {
        errorMessage.remove();
    }

    courseFormElement.reset();
    displayCourseRegistrations();
};

// Display course registrations
const displayCourseRegistrations = () => {
    courseRegistrationsElement.replaceChildren();

    getAllCourses().forEach((course) => {
        const registrationCard = document.createElement('article');
        registrationCard.classList.add('card', 'registration-card');
        registrationCard.append(
            createCardContent(course),
            createCourseInfo(course)
        );

        const courseBookings = getBookingsByCourseId(course.id);

        if (courseBookings.length === 0) {
            const message = document.createElement('p');
            message.textContent = 'No bookings yet.';
            registrationCard.appendChild(message);
        } else {
            courseBookings.forEach((booking) => {
                const customer = getCustomer(booking.customerId);

                if (customer) {
                    displayRegisteredCustomer(
                        customer,
                        booking,
                        registrationCard
                    );
                }
            });
        }

        courseRegistrationsElement.appendChild(registrationCard);
    });
};

// Display registered customer
const displayRegisteredCustomer = (customer, booking, containerElement) => {
    const customerContainer = document.createElement('div');
    customerContainer.classList.add('registered-customer');

    displayCustomerProfile(customer, customerContainer);

    const bookingMode = document.createElement('p');
    bookingMode.textContent = `Booking mode: ${
        booking.bookingMode === 'classroom' ? 'Classroom' : 'Distance'
    }`;

    customerContainer.appendChild(bookingMode);
    containerElement.appendChild(customerContainer);
};

// Add event listeners
const addEventListeners = () => {
    courseFormElement.addEventListener('submit', handleAddCourse);
    logoutButtonElement.addEventListener('click', () => {
        handleLogout('../login/login.html');
    });
};

// Load HTML document
document.addEventListener('DOMContentLoaded', initApp);
