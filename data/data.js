// Course data
const courses = [
    {
        id: 1,
        courseNumber: "WCE-101",
        title: "Modern JavaScript & DOM Foundations",
        days: 5,
        cost: 12900,
        isPopular: true,
        availableModes: ["classroom", "distance"],
        startDate: "2027-02-10",
        imageUrl: "https://picsum.photos/id/0/600/400",
        description: "Learn modern JavaScript fundamentals and how to interact with the DOM."
    },
    {
        id: 2,
        courseNumber: "WCE-102",
        title: "Semantic HTML5, CSS Grid & Accessibility",
        days: 4,
        cost: 9900,
        isPopular: true,
        availableModes: ["classroom"],
        startDate: "2027-03-15",
        imageUrl: "https://picsum.photos/id/1/600/400",
        description: "Build accessible and responsive websites using semantic HTML and modern CSS."
    },
    {
        id: 3,
        courseNumber: "WCE-103",
        title: "TypeScript for Web Developers",
        days: 3,
        cost: 8500,
        isPopular: false,
        availableModes: ["distance"],
        startDate: "2027-04-12",
        imageUrl: "https://picsum.photos/id/2/600/400",
        description: "Discover TypeScript and learn how to write more reliable JavaScript applications."
    }
];

// Customer data
const customers = [
    {
        id: 1,
        customerName: "Anna Svensson",
        billingAddress: "Storgatan 10, Växjö",
        email: "anna@example.com",
        mobile: "0701234567"
    },
    {
        id: 2,
        customerName: "Erik Johansson",
        billingAddress: "Kungsgatan 5, Kalmar",
        email: "erik@example.com",
        mobile: "0709876543"
    }
];

// Booking data
const bookings = [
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

const getCourse = (id) => {
    const course = courses.find((course) => course.id === +id);

    return course === undefined ? null : course;
};

const listAllCourses = () => {
    return courses;
};
