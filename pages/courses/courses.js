import { getAllCourses } from '../../data/data.js';

import { initializeData } from '../../js/init.js';

import {
    createCard,
    createCardContent,
    createImage,
    addCourseClickHandler
} from '../../js/scripts.js';

// Get HTML elements
const coursesListElement = document.querySelector('#courses-list');
const searchInput = document.querySelector('#filter');
const courseModeSelect = document.querySelector('#course-mode');
const popularFilter = document.querySelector('#popular-filter');

// Initialize app
const initApp = () => {
    initializeData();
    displayCourseList();
    addEventListeners();
};

// Load courses from data
const displayCourseList  = () => {
    const courseList = getAllCourses();
    displayCourses(courseList);
};

// Display courses
const displayCourses = (courseList) => {
    coursesListElement.replaceChildren();

    courseList.forEach((course) => {
        const card = createCourseCard(course);
        coursesListElement.appendChild(card);
    });
};

// Create course card
const createCourseCard = (course) => {
    const card = createCard();
    card.setAttribute('id', course.id);

    const image = createImage(course.imageUrl, course.title);
    const cardContent = createCardContent(course);

    addCourseClickHandler(card, './details/course-details.html');

    card.appendChild(image);
    card.appendChild(cardContent);

    return card;
};

// Handle course search and filters
const handleSearch = () => {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedMode = courseModeSelect.value;
    const popularOnly = popularFilter.checked;

    const courseList = getAllCourses();

    const filteredCourses = courseList.filter((course) => {
        return (
            course.title.toLowerCase().includes(searchTerm) &&
            (selectedMode === 'all' || course.availableModes.includes(selectedMode)) &&
            (!popularOnly || course.isPopular === true)
        );
    });

    displayCourses(filteredCourses);
};

// Add event listeners
const addEventListeners = () => {
    searchInput.addEventListener('input', handleSearch);
    courseModeSelect.addEventListener('change', handleSearch);
    popularFilter.addEventListener('change', handleSearch);
};

// Load HTML document
document.addEventListener('DOMContentLoaded', initApp);
