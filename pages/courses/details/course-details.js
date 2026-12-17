import { getCourse } from "../../../data/data.js";
import {
    createCardContent,
    createCourseInfo,
    createImage
} from "../../../js/scripts.js";

import { initializeData } from '../../../js/init.js';

// Get HTML element
const courseDetailsElement = document.querySelector('#course-details');

// Initialize app
const initApp = () => {

    initializeData();
    const courseId = location.search.split('=')[1];
    const course = getCourse(courseId);

    displayCourse(course);
};

// Display course details

const displayCourse = (course) => {
    const cardContent = createCardContent(course);
    const courseImage = createImage(course.imageUrl, course.title);
    const courseInfo = createCourseInfo(course);
    const bookingButton = createBookingButton(course.id);

    cardContent.appendChild(courseInfo);
    cardContent.appendChild(bookingButton);

    courseDetailsElement.appendChild(courseImage);
    courseDetailsElement.appendChild(cardContent);
};

// Create booking button
const createBookingButton = (courseId) => {
    const button = document.createElement('a');
    button.classList.add('btn', 'btn-booking');
    button.textContent = 'Book this course';
    button.href = `../../booking/booking.html?courseId=${courseId}`;

    return button;
};

// Load HTML document
document.addEventListener('DOMContentLoaded', initApp);