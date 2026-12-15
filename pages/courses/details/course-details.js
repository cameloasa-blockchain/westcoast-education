import { getCourse } from "../../../data/data.js";
import {
    createCardContent,
    createCourseInfo,
    createImage
} from "../../../js/scripts.js";

// Get HTML element
const courseDetailsElement = document.querySelector('#course-details');

// Initialize app
const initApp = () => {
    const courseId = location.search.split('=')[1];
    const course = getCourse(courseId);

    displayCourse(course);
};

// Display course details

const displayCourse = (course) => {
    const cardContent = createCardContent(course);
    const courseImage = createImage(course.imageUrl, course.title);
    const courseInfo = createCourseInfo(course);

    cardContent.appendChild(courseInfo);

    courseDetailsElement.appendChild(courseImage);
    courseDetailsElement.appendChild(cardContent);
};

// Load HTML document
document.addEventListener('DOMContentLoaded', initApp);