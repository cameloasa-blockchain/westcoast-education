import {
    getCustomerByEmail,
    getCustomer,
    addCustomer,
    getAllCustomers,
    addBooking,
    getBooking,
    getAllBookings,
    getCourse,
    getAllCourses,
    addCourse,

} from './../data/data.js';

// CUSTOMERS
console.log('--- CUSTOMERS TESTS ---');

// Test 1: Get all customers
console.log('Test 1: Get all customers');
console.log(getAllCustomers())

// Test 2: Get customer by ID
console.log('Test 2: Get customer by ID');
console.log(getCustomer(2));

// Test 3: Get customer by email
console.log('Test 3: Get customer by email');
console.log(getCustomerByEmail("maria@example.com"));

// Test 4: Get customer with non-existing ID
console.log('Test 4: Get non-existing customer');
console.log(getCustomer(999));

// Test 5: Get customer with non-existing email
console.log('Test 5: Get non-existing customer');
console.log(getCustomerByEmail("test@test.com"));

// Test 6: Add a new customer
const newCustomer = {
    customerName: "Maria Andersson",
    billingAddress: "Testgatan 10, Växjö",
    email: "maria@example.com",
    mobile: "0701112233"
};
console.log('Test 6: Add a new customer');
addCustomer(newCustomer);
console.log(getAllCustomers());

// BOOKING
console.log('--- BOOKING TESTS ---');

// Test 1: Get all bookings
console.log('Test 1: Get all bookings');
console.log(getAllBookings())

// Test 2: Get booking by ID
console.log('Test 2: Get booking by ID');
console.log(getBooking(2));

// Test 3: Get booking with non-existing ID
console.log('Test 3: Get non-existing booking');
console.log(getBooking(999));

// Test 4: Add a new booking
const newBooking = {
    courseId: 3,
    customerId: 3,
    bookingMode: "distance"
};

addBooking(newBooking)
console.log(getAllBookings())
console.log(getBooking(4));

// COURSES

console.log('--- COURSES TESTS ---');

// Test 1: Get all courses
console.log('Test 1: Get all courses');

console.log(getAllCourses());

// Test 2: Get course by ID
console.log('Test 2: Get course by ID');

console.log(getCourse(1));

// Test 3: Get course with non-existing ID
console.log('Test 3: Get non-existing course');

console.log(getCourse(999));

// Test 4: Add a new course
console.log('Test 4: Add a new course');

const newCourse = {
    courseNumber: "WCE-104",
    title: "Advanced JavaScript",
    months: 3,
    price: 8900,
    isPopular: false,
    availableModes: ["distance"],
    startDate: "2027-05-10",
    imageUrl: "https://picsum.photos/id/3/600/400",
    description: "Improve your JavaScript skills."
};

addCourse(newCourse);

console.log(getAllCourses());
console.log(getCourse(4));
