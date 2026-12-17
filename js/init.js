import {
    loadCourses,
    loadCustomers,
    loadBookings
} from '../data/localStorage.js';

import {
    setCourses,
    setCustomers,
    setBookings
} from '../data/data.js';

// Initialize application data
export const initializeData = () => {
    const savedCourses = loadCourses();
    const savedCustomers = loadCustomers();
    const savedBookings = loadBookings();

    setCourses(savedCourses);
    setCustomers(savedCustomers);
    setBookings(savedBookings);
};