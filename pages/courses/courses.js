// Get HTML element
const list = document.querySelector('#courses-list');

// Initialize app
const initApp = () => {
    loadCourses();
};

// Load courses from data
const loadCourses = () => {
    displayCourses(courses);
};

// Display courses
const displayCourses = (courseList) => {
    courseList.forEach((course) => {
        const card = createCard(course);
        list.appendChild(card);
    });
};

// Create course card
const createCard = (course) => {
    const card = document.createElement('article');
    card.classList.add('card');
    card.setAttribute('id', course.id);

    addCourseClickHandler(card, './details/course-details.html');

    const image = createImage(course.imageUrl, course.title);

    const content = document.createElement('div');
    content.classList.add('card-content');

    const title = document.createElement('h2');
    title.textContent = course.title;

    const description = document.createElement('p');
    description.textContent = course.description;

    content.appendChild(title);
    content.appendChild(description);

    card.appendChild(image);
    card.appendChild(content);

    return card;
};

// Create course image
const createImage = (imageUrl, alt, id) => {
    const image = document.createElement('img');
    image.src = imageUrl;
    image.alt = alt;
    image.id = id;

    return image;
};

// Add click handler to a course card
const addCourseClickHandler = (card, url) => {

    // Get course ID from card
    const id = card.getAttribute('id');

    // Add click event
    card.addEventListener('click', () => {
        location.href = `${url}?courseId=${id}`;
    });
};

// Load HTML document
document.addEventListener('DOMContentLoaded', initApp);
