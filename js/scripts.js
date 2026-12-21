// Create course image
export const createImage = (imageUrl, alt) => {
    const image = document.createElement('img');
    image.src = imageUrl;
    image.alt = alt;
    return image;
};

// Create course card
export const createCard = () => {
    const card = document.createElement('article');
    card.classList.add('card');

    return card;
};

// Create course card content
export const createCardContent = (course) => {

    const courseContent = document.createElement('div');
    courseContent.classList.add('card-content');

    const title = document.createElement('h2');
    title.textContent = course.title;

    const description = document.createElement('p');
    description.textContent = course.description;

    courseContent.appendChild(title);
    courseContent.appendChild(description);

    return courseContent;
};

// Create course information
export const createCourseInfo = (course) => {

    const courseInfo = document.createElement('div');
    courseInfo.classList.add('card-info');

    const courseNumber = document.createElement('p');
    courseNumber.textContent = `Course number: ${course.courseNumber}`;

    const duration = document.createElement('p');
    duration.textContent = `Duration: ${course.months} months`;

    const price = document.createElement('p');
    price.textContent = `Price: ${course.price} SEK`;

    const availableModes = document.createElement('p');
    availableModes.textContent = `Available modes: ${course.availableModes.join(', ')}`;

    const startDate = document.createElement('p');
    startDate.textContent = `Start date: ${course.startDate}`;

    courseInfo.appendChild(courseNumber);
    courseInfo.appendChild(duration);
    courseInfo.appendChild(price);
    courseInfo.appendChild(availableModes);
    courseInfo.appendChild(startDate);

    return courseInfo;
};

// Add click handler to a course card
export const addCourseClickHandler = (card, url) => {

    // Get course ID from card
    const id = card.getAttribute('id');

    // Add click event
    card.addEventListener('click', () => {
        location.href = `${url}?courseId=${id}`;
    });
};

// Display error message
export const displayErrorMessage = (
    formElement,
    className,
    message
) => {
    let errorMessage = formElement.querySelector(`.${className}`);

    if (!errorMessage) {
        errorMessage = document.createElement('p');
        errorMessage.classList.add(className);
        errorMessage.setAttribute('role', 'alert');

        formElement.prepend(errorMessage);
    }

    errorMessage.textContent = message;
};

// Handle logout
export const handleLogout = (loginUrl) => {
    localStorage.removeItem('customerId');
    localStorage.removeItem('userRole');

    location.href = loginUrl;
};

// Display customer profile
export const displayCustomerProfile = (customer, containerElement) => {
    const customerName = document.createElement('p');
    customerName.textContent = `Name: ${customer.customerName}`;

    const address = document.createElement('p');
    address.textContent = `Billing address: ${customer.billingAddress}`;

    const email = document.createElement('p');
    email.textContent = `Email: ${customer.email}`;

    const mobile = document.createElement('p');
    mobile.textContent = `Mobile: ${customer.mobile}`;

    containerElement.append(
        customerName,
        address,
        email,
        mobile
    );
};

// Create booking card
export const createBookingCard = (booking, course) => {
    const article = document.createElement('article');
    article.classList.add('card');

    const title = document.createElement('h3');
    title.textContent = course.title;

    const courseNumber = document.createElement('p');
    courseNumber.textContent = `Course number: ${course.courseNumber}`;

    const duration = document.createElement('p');
    duration.textContent = `Duration: ${course.months} months`;

    const mode = document.createElement('p');
    mode.textContent = `Booking mode: ${
        booking.bookingMode === 'classroom'
            ? 'Classroom'
            : 'Distance'
    }`;

    article.append(title, courseNumber, duration, mode);

    return article;
};