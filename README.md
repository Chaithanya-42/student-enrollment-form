# Student Enrollment Form

## Description

Student Enrollment Form is a web-based micro project developed using HTML, CSS, JavaScript, jQuery, Bootstrap and JsonPowerDB.

The application allows users to manage student enrollment details through a simple and interactive web form.

The following student information can be maintained:

- Roll Number
- Full Name
- Class
- Birth Date
- Address
- Enrollment Date

The application performs the following operations:

- Create/Save a new student record
- Read/Search an existing student record using Roll Number
- Update an existing student record
- Reset the form

JsonPowerDB is used as the backend database through its REST APIs.

---

## Technologies Used

- HTML5
- CSS3
- JavaScript
- jQuery
- Bootstrap
- JsonPowerDB
- REST API

---

## Features

### 1. Save Student

A new student can be added by entering the required details and clicking the **Save** button.

### 2. Search Student

Enter an existing Roll Number. The application retrieves the corresponding student details from JsonPowerDB.

### 3. Update Student

After an existing student record is loaded, the user can modify the details and click the **Change** button to update the record.

### 4. Reset

The **Reset** button clears the form and returns it to its initial state.

### 5. Form Validation

The application validates all required fields before sending data to the database.

---

## Benefits of Using JsonPowerDB

JsonPowerDB provides several benefits for this project:

- Simple and easy-to-use database API
- Fast database operations
- REST API based communication
- No complicated backend server required for this micro project
- Easy integration with JavaScript and web applications
- Supports JSON-based data
- Reduces development time
- Suitable for rapid application development
- Provides simple CRUD operations
- Easy to maintain and understand

---

## Scope of Functionalities

The project currently supports:

- Student record creation
- Student record retrieval
- Student record updating
- Form reset
- Input validation
- Database interaction using JsonPowerDB APIs

---

## How the Application Works

### New Student

1. Enter a unique Roll Number.
2. Enter the student details.
3. Click **Save**.
4. The details are stored in JsonPowerDB.

### Existing Student

1. Enter an existing Roll Number.
2. The application retrieves the student's details.
3. Modify the required information.
4. Click **Change**.
5. The updated information is stored in JsonPowerDB.

### Reset

Click **Reset** to clear the form and start a new operation.

---

## Database

### Database Name

`SCHOOL-DB`

### Relation/Table Name

`STUDENT-TABLE`

### Fields

| Field | Description |
|---|---|
| rollNo | Student Roll Number |
| fullName | Student Full Name |
| class | Student Class |
| birthDate | Student Birth Date |
| address | Student Address |
| enrollmentDate | Student Enrollment Date |

---

## Project Structure

```text
Student-Enrollment-Form/
│
├── index.html
├── index.js
├── style.css
└── README.md
