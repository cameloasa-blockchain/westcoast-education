import {
    loadCourses,
    loadCustomers,
    loadBookings,
    saveCourses
} from '../data/localStorage.js';

import {
    setCourses,
    setCustomers,
    setBookings,
    getAllCourses
} from '../data/data.js';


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
    const dayOfMonth = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${dayOfMonth}`;
};

// Initialize application data
export const initializeData = () => {
    const savedCourses = loadCourses();
    const savedCustomers = loadCustomers();
    const savedBookings = loadBookings();

    setCourses(savedCourses);
    setCustomers(savedCustomers);
    setBookings(savedBookings);

    const courses = getAllCourses();
    let coursesUpdated = false;

    courses.forEach((course) => {
        if (!course.endDate) {
            course.endDate = calculateEndDate(
                course.startDate,
                course.months
            );
            coursesUpdated = true;
        }
    });

    if (coursesUpdated) {
        saveCourses(courses);
    }
};
