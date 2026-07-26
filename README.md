# Secure Electronic Voting System

A secure web based electronic voting application built using **Node.js**, **Express.js**, and **Visual Studio Code**. The project allows users to register, log in, and cast a single vote in a government style election while ensuring that every user can vote only once. The system focuses on authentication, vote integrity, and secure data handling.

> **Note:** This project is currently intended for educational purposes and runs locally on **localhost**. It is not deployed to a public server.

---

## Features

* User registration with secure authentication
* User login system
* Password hashing for secure password storage
* One vote per registered user
* Candidate selection page
* Secure vote submission
* Vote storage in the database
* Duplicate vote prevention
* Protected routes using authentication
* User friendly interface
* Admin functionality for election management
* Input validation
* Basic security against common web vulnerabilities

---

## Technology Stack

### Frontend

* HTML
* CSS
* JavaScript

### Backend

* Node.js
* Express.js

### Development Environment

* Visual Studio Code

### Database

* MySQL *(Replace this if you used MongoDB or another database.)*

---

## How It Works

1. A new user creates an account.
2. The user logs in using their credentials.
3. After successful authentication, the user is redirected to the voting page.
4. The user selects a candidate and submits their vote.
5. The system checks whether the user has already voted.
6. If the user has not voted before, the vote is recorded successfully.
7. Once a vote is submitted, the same account cannot vote again.
8. Election results can be viewed by the administrator.

---

## Security Features

* Passwords are securely hashed before being stored.
* Authentication protects restricted pages.
* Only logged in users can access the voting system.
* Duplicate voting is prevented.
* User input is validated before processing.
* Protection against common vulnerabilities such as SQL Injection and Cross Site Scripting.
* Secure routing using Express middleware.

---

## Project Structure

```
Secure-Electronic-Voting-System/
│
├── public/
│   ├── css/
│   ├── js/
│   └── images/
│
├── routes/
│
├── views/
│
├── middleware/
│
├── database/
│
├── app.js
├── package.json
└── README.md
```

---

## Installation

Clone the repository

```bash
git clone https://github.com/yourusername/yourrepository.git
```

Go to the project folder

```bash
cd yourrepository
```

Install dependencies

```bash
npm install
```

Start the server

```bash
npm start
```

Open your browser and visit

```
http://localhost:3000
```

---

## Future Improvements

* Email verification
* Two factor authentication
* Election scheduling
* Live result dashboard
* Audit logs
* Responsive mobile interface
* HTTPS deployment
* Docker support
* Cloud database integration

---

## Disclaimer

This project was developed for educational and demonstration purposes only. It is not affiliated with any government election authority and should not be used for official elections without extensive security testing, legal compliance, and infrastructure improvements.

---

## Author

Developed by **Reyaansh Singh**
