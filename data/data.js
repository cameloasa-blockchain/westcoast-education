// Course data
let courses = [
    {
        id: 1,
        courseNumber: "WCE-101",
        title: "Modern JavaScript & DOM Foundations",
        months: 5,
        price: 12900,
        isPopular: true,
        availableModes: ["classroom", "distance"],
        startDate: "2027-02-10",
        endDate: "2027-07-10",
        imageUrl: "https://picsum.photos/id/0/600/400",
        description: "Learn modern JavaScript fundamentals and how to interact with the DOM."
    },
    {
        id: 2,
        courseNumber: "WCE-102",
        title: "Semantic HTML5, CSS Grid & Accessibility",
        months: 4,
        price: 9900,
        isPopular: true,
        availableModes: ["classroom"],
        startDate: "2027-03-15",
        endDate: "2027-07-15",
        imageUrl: "https://picsum.photos/id/1/600/400",
        description: "Build accessible and responsive websites using semantic HTML and modern CSS."
    },
    {
        id: 3,
        courseNumber: "WCE-103",
        title: "TypeScript for Web Developers",
        months: 3,
        price: 8500,
        isPopular: false,
        availableModes: ["distance"],
        startDate: "2027-04-12",
        endDate: "2027-07-12",
        imageUrl: "https://picsum.photos/id/2/600/400",
        description: "Discover TypeScript and learn how to write more reliable JavaScript applications."
    }
];

// Customer data
let customers = [
    {
        id: 1,
        customerName: "Anna Svensson",
        billingAddress: "Storgatan 10, Växjö",
        email: "anna@example.com",
        mobile: "0701234567",
        password: "demo123",
        role: "customer"
    },
    {
        id: 2,
        customerName: "Erik Johansson",
        billingAddress: "Kungsgatan 5, Kalmar",
        email: "erik@example.com",
        mobile: "0709876543",
        password: "demo456",
        role: "customer"
    }
];

// Admin data
const admin = {
    id: 1,
    email: "admin@westcoast.com",
    password: "admin123",
    role: "admin"
};

// Booking data
let bookings = [
    {
        id: 1,
        courseId: 1,
        customerId: 1,
        bookingMode: "classroom"
    },
    {
        id: 2,
        courseId: 2,
        customerId: 1,
        bookingMode: "distance"
    },
    {
        id: 3,
        courseId: 1,
        customerId: 2,
        bookingMode: "distance"
    }
];

//courses
export const getCourse = (id) => {
    const course = courses.find((course) => course.id === +id);
    return course === undefined ? null : course;
};

export const getAllCourses = () => {
    return courses;
};

export const addCourse = (course) => {
    const newId = Math.max(...courses.map((course) => course.id)) + 1;

    course.id = newId;
    courses.push(course);
};

export const setCourses = (savedCourses) => {
    if (savedCourses !== null) {
        courses = savedCourses;
    }
};

//customers
export const getAllCustomers = () => {
    return customers;
}

export const getCustomerByEmail = (email) => {
    const customer = customers.find((customer) => customer.email === email);
    return customer === undefined ? null : customer;

}

export const getCustomer = (id) => {
    const customer = customers.find((customer) => customer.id === +id );
    return customer === undefined ? null : customer;

}

export const addCustomer = (customer) => {
    const newId = customers.length +1;
    customer.id = newId;
    customers.push(customer);
}

export const setCustomers = (savedCustomers) => {
    if (savedCustomers !== null) {
        customers = savedCustomers;
    }
};

// Get admin by email
export const getAdminByEmail = (email) => {
    return admin.email === email ? admin : null;
};

//bookings
export const getAllBookings = () => {
    return bookings;
}	

export const getBooking = (id) => {
    const booking = bookings.find((booking) => booking.id === +id);
    return booking === undefined ? null : booking;
}

export const addBooking = (booking) => {
    const newId = bookings.length +1;
    booking.id = newId;
    bookings.push(booking);
}

export const setBookings = (savedBookings) => {
    if (savedBookings !== null) {
        bookings = savedBookings;
    }
};

export const getBookingsByCustomerId = (customerId) => {
    return bookings.filter(
        (booking) => booking.customerId === +customerId
    );
};

export const getBookingsByCourseId = (courseId) => {
    return bookings.filter(
        (booking) => booking.courseId === +courseId
    );
};