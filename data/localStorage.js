export const saveCustomers = (customers) => {
    localStorage.setItem('customers', JSON.stringify(customers));
};

export const loadCustomers = () => {
    const savedCustomers = localStorage.getItem('customers');

    return savedCustomers === null
        ? null
        : JSON.parse(savedCustomers);
};

export const saveCourses = (courses) =>{
    localStorage.setItem('courses', JSON.stringify(courses));
}

export const loadCourses = () => {
    const savedCourses = localStorage.getItem('courses');

    return savedCourses === null
        ? null
        : JSON.parse(savedCourses);
}

export const saveBookings = (bookings) =>{
    localStorage.setItem('bookings', JSON.stringify(bookings));
}

export const loadBookings = () => {
    const savedBookings = localStorage.getItem('bookings');

    return savedBookings === null
        ? null
        : JSON.parse(savedBookings);
}