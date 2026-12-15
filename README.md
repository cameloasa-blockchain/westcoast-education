# WestCoast Education

A web application for presenting courses and managing course bookings. The project is developed as part of a JavaScript course assignment.

## Quick link

[https://cameloasa-blockchain.github.io/westcoast-education/]

## Features

### Course Presentation

- Browse available courses.
- View course details.
- Choose between classroom and distance learning.
- Book a course.

### Administration

- Add new courses.
- View course bookings and customer information.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- Local Storage

## Project Structure

```text

westcoast-education/
│
├── assets/
│   ├── css/
│   │   ├── colors.css
│   │   ├── reset.css
│   │   ├── global.css
│   │   ├── components.css
│   │   └── utilities.css
│   │
│   └── js/
│
├── data/
│   ├── data.js
│   └── storage.js
│
├── images/
│
├── pages/
│   ├── courses/
│   │   ├── courses.html
│   │   ├── courses.css
│   │   ├── courses.js
│   │   │
│   │   └── details/
│   │       ├── course-details.html
│   │       ├── course-details.css
│   │       └── course-details.js
│   │
│   ├── login/
│   │   ├── login.html
│   │   ├── login.css
│   │   └── login.js
│   │
│   ├── register/
│   │   ├── register.html
│   │   ├── register.css
│   │   └── register.js
│   │
│   ├── booking/
│   │   ├── booking.html
│   │   ├── booking.css
│   │   └── booking.js
│   │
│   └── administration/
│       ├── administration.html
│       ├── administration.css
│       └── administration.js
│
├── index.html
├── .gitignore
└── README.md

```

## Getting Started

1. Clone or download the repository.
2. Open the project in Visual Studio Code.
3. Run the application using Live Server.

## Notes

This project uses JavaScript arrays for initial test data and Local Storage for client-side data persistence. No backend or database is used.

## Author

Developed as part of a JavaScript course assignment.
