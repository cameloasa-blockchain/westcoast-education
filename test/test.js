import {
    getCustomerByEmail,
    getCustomer,
    addCustomer,
    getAllCustomers,
    addBooking,
    getBooking,
    getAllBookings,

} from './../data/data.js';

const newCustomer = {
    customerName: "Maria Andersson",
    billingAddress: "Testgatan 10, Växjö",
    email: "maria@example.com",
    mobile: "0701112233"
};



addCustomer(newCustomer);

console.log(getAllCustomers())
console.log(getCustomer(3));
console.log(getCustomerByEmail("maria@example.com"));
console.log(getAllCustomers())

const newBooking = {
    courseId: 3,
    customerId: 3,
    bookingMode: "distance"
};

addBooking(newBooking)
console.log(getBooking(4))
console.log(getAllBookings())