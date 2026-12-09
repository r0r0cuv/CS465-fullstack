# Travlr Getaways – Full Stack Web Application

## CS 465 – Full Stack Development

**Developer:** Rosalie L. Reblora  
**University:** Southern New Hampshire University (SNHU)  
**Program:** Bachelor of Science in Computer Science  
**Project:** Travlr Getaways  
**Completion:** December 2026  

---

## Project Overview

Travlr Getaways is a full stack travel web application developed using the MEAN stack as part of my CS 465 Full Stack Development course at Southern New Hampshire University.

The application consists of a customer-facing website for viewing available travel packages and an administrative Single-Page Application (SPA) for managing travel packages, pricing, and trip information.

Throughout this project, I developed and integrated the front end, back end, RESTful API, NoSQL database, and authentication system. The project demonstrates my understanding of full stack architecture, software development frameworks, database integration, application security, and troubleshooting.

---

## Technologies and Tools

| Technology | Purpose |
|---|---|
| MongoDB | NoSQL database for storing trip and user information |
| Express.js | Backend web application framework |
| Angular | Administrative Single-Page Application |
| Node.js | Server-side JavaScript runtime |
| Mongoose | Database modeling and schema management |
| Handlebars (HBS) | Dynamic server-side HTML templates |
| JavaScript | Backend application development |
| TypeScript | Angular application development |
| HTML5 | Webpage structure |
| CSS3 | Website styling |
| Bootstrap | Responsive user interface design |
| Passport.js | User authentication |
| JSON Web Token (JWT) | Token-based authentication and API security |
| Postman | REST API testing |
| MongoDB Compass | Database management and verification |
| Git and GitHub | Version control and source code management |
| Visual Studio Code | Development environment |
| PowerShell | Command-line development and project management |

---

## Application Architecture

The application follows a three-tier architecture consisting of the presentation layer, application layer, and database layer.

### Presentation Layer

- Customer-facing website using HTML, CSS, and Handlebars.
- Administrative SPA developed using Angular and TypeScript.
- Reusable Angular components and responsive Bootstrap styling.
- Login and logout interfaces.
- Trip listing, Add Trip, and Edit Trip functionality.

### Application Layer

- Node.js and Express.js backend server.
- Model-View-Controller (MVC) architecture.
- RESTful API endpoints for retrieving and managing trip information.
- Passport authentication and JWT validation.
- Controllers and middleware for processing application requests.

### Database Layer

- MongoDB NoSQL database.
- Mongoose schemas and data models.
- Trips collection for travel package information.
- Users collection for account and authentication information.

### Application Data Flow

```text
Customer-Facing Website       Angular Admin SPA
    HTML / Handlebars          Angular / TypeScript
            |                          |
            v                          v
       Express MVC              Angular Services
            |                          |
            +------------+-------------+
                         |
                         v
                Express REST API
                         |
               Authentication / JWT
                         |
                         v
                 Mongoose Models
                         |
                         v
                  MongoDB Database
```

---

## Module Development Progress

| Module | Development Focus | Status |
|---|---|---|
| Module 1 | Full Stack Environment Setup | Completed |
| Module 2 | MVC Routing | Completed |
| Module 3 | Static HTML to Templates with JSON | Completed |
| Module 4 | NoSQL Database Integration | Completed |
| Module 5 | RESTful API Development | Completed |
| Module 6 | Angular Single-Page Application | Completed |
| Module 7 | Authentication and Application Security | Completed |

---

## Module 1 – Full Stack Environment Setup

In Module One, I established the development environment and configured the initial customer-facing website for Travlr Getaways.

### Accomplishments

- Configured Node.js and Express.js.
- Set up the project using Visual Studio Code.
- Organized the initial project directory.
- Implemented the static customer-facing website.
- Configured HTML, CSS, images, and other static resources.
- Started and tested the local Express web server.
- Established version control using Git and GitHub.

### Skills Developed

- Node.js environment configuration
- Express application setup
- HTML and CSS development
- Command-line navigation
- Git and GitHub version control
- Local web server troubleshooting

---

## Module 2 – Model-View-Controller (MVC) Routing

In Module Two, I reorganized the Express application using the Model-View-Controller architecture to improve maintainability and separation of responsibilities.

### Accomplishments

- Created Express routes and controllers.
- Configured Handlebars views.
- Implemented reusable headers and layouts.
- Connected routes to the appropriate controllers.
- Configured dynamic webpage rendering.
- Tested the customer-facing travel page.

### Skills Developed

- MVC architecture
- Express routing
- Controller development
- Handlebars templates
- Separation of application responsibilities

---

## Module 3 – Static HTML to Templates with JSON

In Module Three, I converted the static HTML travel page into a dynamic webpage using Handlebars and JSON data.

### Accomplishments

- Converted static HTML into Handlebars templates.
- Created JSON data for travel packages.
- Implemented dynamic trip rendering.
- Used Handlebars expressions and iteration.
- Reduced repetitive HTML code.
- Verified that trip information displayed correctly.

### Skills Developed

- JSON data structures
- Dynamic webpage rendering
- Handlebars templating
- Reusable layouts and partials
- Data-driven web development

---

## Module 4 – NoSQL Database Integration

In Module Four, I configured MongoDB and integrated the database with the Express application using Mongoose.

### Accomplishments

- Configured the MongoDB database.
- Established a database connection using Mongoose.
- Created a schema and model for travel packages.
- Seeded the database with initial trip information.
- Retrieved and verified database records.
- Used MongoDB Compass to inspect collections and documents.

### Skills Developed

- NoSQL database development
- MongoDB collections and documents
- Mongoose schemas and models
- Database connectivity
- Database seeding
- Data validation and troubleshooting

---

## Module 5 – RESTful API Development

In Module Five, I developed RESTful API endpoints to establish communication between the application and the MongoDB database.

### Accomplishments

- Created API routes and controllers.
- Implemented endpoints for retrieving travel packages.
- Retrieved individual trips using unique trip codes.
- Returned database information in JSON format.
- Connected the customer-facing website to the REST API.
- Tested API responses using Postman and the browser.

### Skills Developed

- RESTful API architecture
- HTTP requests and responses
- API routing and controllers
- JSON responses
- Postman API testing
- Frontend and backend integration

---

## Module 6 – Angular Single-Page Application

In Module Six, I developed an administrative interface using Angular, allowing users to manage travel packages through a more interactive application.

### Accomplishments

- Configured the Angular development environment.
- Created reusable Angular components.
- Developed the Trip Listing component.
- Developed the Trip Card component.
- Implemented Add Trip functionality.
- Implemented Edit Trip functionality.
- Created services to communicate with the Express REST API.
- Configured Angular routing and reactive forms.
- Applied Bootstrap styling.
- Tested GET, POST, and PUT requests.
- Verified database updates using MongoDB Compass.

### Skills Developed

- Angular and TypeScript
- Component-based architecture
- Angular services
- Dependency injection
- Reactive forms
- Data binding
- HTTP client configuration
- REST API integration
- Responsive user interface development

---

## Module 7 – Authentication and Application Security

In Module Seven, I implemented authentication and security controls to protect administrative operations and REST API endpoints.

### Accomplishments

- Created a Mongoose user schema.
- Implemented password hashing and salting.
- Configured Passport local authentication.
- Developed user registration and login endpoints.
- Implemented JSON Web Token (JWT) authentication.
- Protected POST and PUT trip endpoints.
- Created an Angular authentication service.
- Developed the login component.
- Implemented login and logout functionality.
- Created a navigation bar.
- Configured conditional visibility of Add Trip and Edit Trip buttons.
- Implemented an Angular JWT HTTP interceptor.
- Protected sensitive configuration using environment variables.
- Tested authenticated API requests.
- Verified application functionality and database persistence.

### Skills Developed

- User authentication
- Password hashing and salting
- Passport.js
- JSON Web Tokens
- Authentication middleware
- Protected REST API endpoints
- Angular HTTP interceptors
- Browser token storage
- Secure environment configuration
- Application security testing

---

## Application Features

### Customer-Facing Website

- Displays available travel packages.
- Dynamically retrieves trip information from the database.
- Uses Handlebars for server-side rendering.
- Displays travel package descriptions, images, and pricing.
- Provides a public interface for viewing travel information.

### Administrative Single-Page Application

- Displays available trips using reusable Angular components.
- Allows authenticated users to add new travel packages.
- Allows authenticated users to edit existing travel packages.
- Updates travel information without a complete page refresh.
- Communicates with the backend through RESTful API services.
- Provides login and logout functionality.
- Hides editing controls when users are not authenticated.

### Security Features

- Password hashing and salting.
- Passport local authentication.
- JWT generation and validation.
- Protected POST and PUT API endpoints.
- Automatic JWT attachment through an HTTP interceptor.
- Token expiration validation.
- Environment variable protection for the JWT secret.
- Conditional display of administrative controls.

---

## RESTful API Endpoints

| Method | Endpoint | Purpose | Authentication |
|---|---|---|---|
| GET | `/api/trips` | Retrieve all available trips | Not required |
| GET | `/api/trips/:tripCode` | Retrieve a specific trip | Not required |
| POST | `/api/trips` | Add a new travel package | JWT required |
| PUT | `/api/trips/:tripCode` | Update an existing travel package | JWT required |
| POST | `/api/register` | Register a new user | Not required |
| POST | `/api/login` | Authenticate an existing user | Email and password |

---

## Project Structure

```text
travlr/
│
├── app_admin/
│   └── src/
│       └── app/
│           ├── add-trip/
│           ├── edit-trip/
│           ├── login/
│           ├── navbar/
│           ├── trip-card/
│           ├── trip-listing/
│           ├── data/
│           ├── services/
│           ├── utils/
│           ├── app.component.ts
│           ├── app.component.html
│           ├── app.config.ts
│           ├── app.routes.ts
│           └── storage.ts
│
├── app_api/
│   ├── config/
│   │   └── passport.js
│   ├── controllers/
│   │   ├── authentication.js
│   │   └── trips.js
│   ├── models/
│   │   ├── db.js
│   │   ├── travlr.js
│   │   └── user.js
│   └── routes/
│       └── index.js
│
├── app_server/
│   ├── controllers/
│   ├── routes/
│   └── views/
│
├── bin/
├── public/
├── app.js
├── package.json
├── package-lock.json
└── .gitignore
```

---

## Application Testing and Verification

I used Postman, the web browser, and MongoDB Compass to test the functionality of the application across the presentation, application, and database layers.

| Test | Expected Result | Status |
|---|---|---|
| Retrieve all trips | HTTP 200 and JSON trip data | Passed |
| Retrieve a specific trip | HTTP 200 and matching trip information | Passed |
| Add a new trip | New trip saved to MongoDB | Passed |
| Update an existing trip | Updated information saved to MongoDB | Passed |
| User registration | User account created and JWT returned | Passed |
| User login | Successful authentication and JWT returned | Passed |
| User logout | Stored authentication token removed | Passed |
| Authenticated trip creation | New travel package displayed | Passed |
| Authenticated trip update | Updated travel package displayed | Passed |
| Logged-out interface | Add and Edit buttons hidden | Passed |
| Database verification | Updated information persisted in MongoDB | Passed |

### Example: Bali Reef Travel Package

During Module Seven, I tested the completed application by creating and updating a new travel package called Bali Reef.

| Trip Information | Original Value | Updated Value |
|---|---|---|
| Trip Code | BALI270615 | BALI270615 |
| Trip Name | Bali Reef | Bali Reef |
| Resort | Bali Beach Resort | Bali Beach Resort |
| Duration | 7 nights | 10 nights |
| Price Per Person | $1,499 | $1,699 |
| Departure Date | June 15, 2027 | June 15, 2027 |

The updated trip information was successfully displayed in the Angular application and verified in MongoDB Compass.

---

## Installation and Setup

### Prerequisites

The following software is required to run the application:

- Node.js and npm
- Angular CLI
- MongoDB
- Git
- Visual Studio Code or another code editor

### Step 1 – Clone the Repository

```bash
git clone https://github.com/r0r0cuv/CS465-fullstack.git
cd CS465-fullstack
git checkout module7
cd travlr
```

### Step 2 – Install Backend Dependencies

```bash
npm install
```

For Windows PowerShell, if required:

```powershell
npm.cmd install
```

### Step 3 – Configure Environment Variables

Generate a secure JWT secret:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Create a `.env` file in the root of the `travlr` directory.

```env
JWT_SECRET=replace_with_your_generated_secret
```

Replace the placeholder with your generated secret.

**Security Note:** The `.env` file must not be committed to GitHub because it contains sensitive authentication configuration.

### Step 4 – Start MongoDB

Ensure the local MongoDB service is running and that the `travlr` database contains the required trip data.

The local MongoDB connection is:

```text
mongodb://127.0.0.1:27017/travlr
```

Seed the database using the project's database seeding process if the database is empty.

### Step 5 – Start the Express Server

From the `travlr` directory:

```powershell
npm.cmd start
```

### Step 6 – Start the Angular Application

Open a separate terminal:

```powershell
cd app_admin
npm.cmd install
ng.cmd serve --host 127.0.0.1 --port 4200
```

Keep both the Express server and Angular development server running.

### Step 7 – Access the Application

| Application | Local URL |
|---|---|
| Customer-Facing Website | http://localhost:3000 |
| Customer Travel Page | http://localhost:3000/travel |
| REST API | http://localhost:3000/api/trips |
| Angular Admin SPA | http://127.0.0.1:4200 |
| Admin Login Page | http://127.0.0.1:4200/login |

To test authenticated operations, register a local test user through the `/api/register` endpoint using Postman before signing in.

---

## Challenges and Troubleshooting

Throughout the development process, I encountered several technical challenges that helped strengthen my problem-solving and troubleshooting skills.

| Challenge | Resolution |
|---|---|
| Server port already in use | Identified the running process and restarted the appropriate server |
| Angular application not displaying data | Verified backend connectivity and configured the HTTP client provider |
| Reactive form errors | Imported ReactiveFormsModule into the appropriate component |
| Duplicate database records | Inspected and removed duplicate records using MongoDB Compass |
| Incorrect departure dates | Configured UTC date formatting in the Angular template |
| Login authentication errors | Verified credentials and tested the authentication endpoint |
| Navigation component errors | Corrected component imports and implemented required methods |
| Protected API requests | Implemented JWT authentication and an Angular HTTP interceptor |
| Sensitive configuration | Excluded the `.env` file from Git version control |
| Dependency vulnerabilities | Reviewed npm audit results and updated applicable dependencies |

These challenges helped me understand the importance of investigating problems systematically across multiple application layers.

---

## Software Design Documentation

As part of this project, I developed a Software Design Document (SDD) to describe the architecture, design decisions, and implementation of the Travlr Getaways application.

The document includes:

- Executive Summary
- Design Constraints
- System Architecture
- Component Diagram
- Sequence Diagram
- Class Diagram
- REST API Endpoints
- User Interface Design
- Application Testing and Verification

---

## Key Learning Outcomes

Through this project, I gained hands-on experience in:

- Designing full stack web application architecture.
- Developing applications using the MEAN stack.
- Implementing the Model-View-Controller design pattern.
- Developing reusable frontend components.
- Building and integrating RESTful APIs.
- Designing and integrating NoSQL databases.
- Implementing authentication and application security.
- Testing and troubleshooting application functionality.
- Managing source code using Git and GitHub.
- Creating technical documentation.
- Understanding communication between interconnected systems.

---

## Project Reflection

Developing Travlr Getaways has been a valuable learning experience because it allowed me to understand how the different components of a full stack application work together.

Before completing this course, I had experience with individual programming languages and technologies. This project helped me combine frontend development, backend development, database management, API integration, and security into one functional application.

One of the most important skills I developed was troubleshooting. When an application does not work as expected, the problem can originate from the frontend, backend, API, database, or configuration. Learning how to investigate each layer independently helped me become more confident in identifying and resolving technical issues.

These skills are also relevant to my professional experience in distribution center systems technology, where I troubleshoot interconnected enterprise applications, investigate system communication issues, and identify incorrect or missing data.

I look forward to applying the knowledge and experience gained from this course to future software development, systems technology, automation, and cybersecurity projects.

---

## Future Enhancements

Potential improvements to the application include:

- Role-based access control for administrators and customers.
- Customer account management.
- Travel package search and filtering by location and price.
- Online travel reservations and booking management.
- Customer itinerary management.
- Automated API and frontend testing.
- Improved error handling and input validation.
- Database duplicate prevention.
- HTTPS configuration for production deployment.
- Cloud deployment and hosting.
- Continuous Integration and Continuous Deployment (CI/CD).
- Application monitoring and performance optimization.

---

## GitHub Module Branches

Explore the development process through the individual module branches:

- [Module 1 – Environment Setup](https://github.com/r0r0cuv/CS465-fullstack/tree/module1)
- [Module 2 – MVC Routing](https://github.com/r0r0cuv/CS465-fullstack/tree/module2)
- [Module 3 – Handlebars and JSON](https://github.com/r0r0cuv/CS465-fullstack/tree/module3)
- [Module 4 – MongoDB Integration](https://github.com/r0r0cuv/CS465-fullstack/tree/module4)
- [Module 5 – RESTful API](https://github.com/r0r0cuv/CS465-fullstack/tree/module5)
- [Module 6 – Angular SPA](https://github.com/r0r0cuv/CS465-fullstack/tree/module6)
- [Module 7 – Authentication and Security](https://github.com/r0r0cuv/CS465-fullstack/tree/module7)

---

## Developer

**Rosalie L. Reblora**

Computer Science Student | Systems Technology Technician | Aspiring Software Engineer

My professional interests include full stack development, enterprise systems, database management, automation, cybersecurity, and cloud technologies.

**GitHub:** [r0r0cuv](https://github.com/r0r0cuv)

---

## Acknowledgments

This project was developed as part of the CS 465 Full Stack Development course at Southern New Hampshire University.

The project incorporates course-provided Travlr Getaways materials, development guides, and instructional resources, along with my implementation, testing, troubleshooting, and documentation.

---

**Project Status:** Modules 1–7 Completed

**Developed by Rosalie L. Reblora | December 2026**
