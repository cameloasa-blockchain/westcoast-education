// Get HTML element
const coursesListElement = document.querySelector('#courses-list');
const searchInput = document.querySelector('#filter');
const courseModeSelect = document.querySelector('#course-mode');
const popularFilter = document.querySelector('#popular-filter');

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
        coursesListElement.appendChild(card);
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
const createImage = (imageUrl, alt) => {
    const image = document.createElement('img');
    image.src = imageUrl;
    image.alt = alt;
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

const handleSearch = () => {
    const searchTerm = searchInput.value.toLowerCase()
    const selectedMode = courseModeSelect.value;
    const popularOnly = popularFilter.checked;

    const courseList = listAllCourses();

    const filteredCourses = courseList.filter((course) => {
    return (
        course.title.toLowerCase().includes(searchTerm) &&
        (selectedMode === 'all' || course.availableModes.includes(selectedMode)) &&
        (!popularOnly || course.isPopular === true)
    );
});
    
    coursesListElement.replaceChildren();
    displayCourses(filteredCourses);
    console.log(filteredCourses)
}


// Load HTML document
document.addEventListener('DOMContentLoaded', initApp);
searchInput.addEventListener('input', handleSearch);
courseModeSelect.addEventListener('change', handleSearch)
popularFilter.addEventListener('change', handleSearch)

