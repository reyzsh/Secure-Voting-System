# SecureVote

### Electronic Voting System | Full-Stack Web Application

![Status](https://img.shields.io/badge/Status-Completed-success)
![Deployment](https://img.shields.io/badge/Demo-Live-brightgreen)
![Node.js](https://img.shields.io/badge/Node.js-Runtime-339933)
![Express.js](https://img.shields.io/badge/Express.js-Backend-black)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Deployed-181717)

## Live Demonstration

**[Launch SecureVote](https://reyzsh.github.io/Secure-Voting-System/)**

Explore the interactive voting experience without downloading
the project or creating an account.

The public demonstration requires no personal information
or credentials.

## Overview

SecureVote is a full-stack electronic voting application
developed to demonstrate user authentication, vote submission,
session management and application security.

The application provides an interactive voting interface
with account registration, password validation, party selection,
vote confirmation and duplicate voting prevention.

The project combines frontend development, backend engineering
and security-oriented programming into a functional educational
application.

## Key Features

### User Management

- User registration and authentication
- Username availability verification
- Password strength validation
- Password hashing using bcrypt
- Server-side session management
- Session termination upon logout

### Voting System

- Interactive party selection interface
- Vote confirmation modal
- One vote per registered account
- Duplicate voting prevention
- Previously recorded vote verification
- Automated vote confirmation page
- Timestamped vote records

### Application Security

- bcrypt password hashing
- Session-based authentication
- HTTP-only session cookies
- Server-side input validation
- Authentication rate limiting
- Security headers using Helmet
- Protected backend data storage
- Cryptographically generated user identifiers
- Zero reported dependency vulnerabilities at the last audit

### User Interface

- Responsive website design
- Interactive animations
- Dynamic voting status
- Mobile-friendly layouts
- Intuitive navigation
- Real-time form validation

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | Node.js, Express.js |
| Password Hashing | bcrypt.js |
| Authentication | Express Session |
| Security Headers | Helmet |
| Rate Limiting | Express Rate Limit |
| Data Storage | JSON |
| Browser Demo | Session Storage |
| Version Control | Git, GitHub |
| Public Deployment | GitHub Pages |

## System Architecture

```mermaid
graph TD
    A[User Interface] --> B[Registration and Login]
    B --> C[Express Backend]
    C --> D[Password Verification]
    D --> E[Session Authentication]
    E --> F[Voting Interface]
    F --> G[Vote Validation]
    G --> H{Already Voted?}
    H -->|Yes| I[Reject Duplicate Vote]
    H -->|No| J[Record Vote]
    J --> K[JSON Data Storage]
    J --> L[Vote Confirmation]
    L --> M[View Recorded Vote]
```

## Application Workflow

1. The user creates an account.
2. Account credentials are validated.
3. Passwords are hashed before storage.
4. The user logs in and receives an authenticated session.
5. The user selects a party.
6. The backend verifies voting eligibility for the account.
7. The vote is recorded with a timestamp.
8. The confirmation page displays the recorded selection.
9. Additional voting attempts are rejected.
10. The user can safely terminate the session by logging out.

## Project Structure

```text
Secure-Voting-System/
│
├── docs/
│   ├── images/
│   ├── .nojekyll
│   ├── demo.js
│   ├── index.html
│   ├── voting.html
│   ├── thank-you.html
│   └── terms.html
│
├── images/
├── login.html
├── signup.html
├── voting.html
├── thank-you.html
├── terms.html
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
├── LICENSE
└── README.md
```

The local users.json database is generated automatically
when the backend starts and is excluded from version control.

## Installation and Local Execution

### Prerequisites

- Node.js
- npm
- Git

### Clone the Repository

```bash
git clone https://github.com/reyzsh/Secure-Voting-System.git
cd Secure-Voting-System
```

### Install Dependencies

```bash
npm ci
```

### Start the Application

```bash
npm start
```

Open the application in your browser:

http://localhost:3000

### Dependency Security Audit

```bash
npm audit
```

## Public Demo vs Full-Stack Application

SecureVote provides two separate execution environments.

| Feature | Public Demo | Full-Stack Application |
|---|---|---|
| Interactive Voting Interface | Yes | Yes |
| Account Registration | Not Required | Yes |
| Server-Side Authentication | No | Yes |
| Password Hashing | Not Applicable | Yes |
| Duplicate Vote Prevention | Per Demo Session | Per Account |
| Vote Confirmation | Yes | Yes |
| View Recorded Vote | Yes | Yes |
| Data Storage | Browser Session | Local JSON Database |
| Backend Required | No | Yes |

The public demonstration is deployed through GitHub Pages
and operates entirely within the browser.

The original full-stack application uses Node.js and Express
and can be executed locally using the installation instructions.

## Testing and Validation

The application has been manually tested for:

- User registration
- Username validation
- Password verification
- Successful login
- Party selection
- Vote submission
- Duplicate vote prevention
- Vote confirmation
- Previously recorded vote verification
- Logout and session termination
- Static website deployment

Dependency security checks have also been performed using
npm audit.

## Security and Privacy

SecureVote implements foundational web application security
practices, including password hashing, session authentication,
rate limiting and server-side validation.

The public demonstration does not request personal credentials
or transmit demonstration votes to a central voting server.

The original application uses local JSON storage and is not
designed for production election infrastructure.

## Project Status

**Completed | Public Demo Live | Full-Stack Application Available**

## Disclaimer

SecureVote is an educational and portfolio project.

It is not affiliated with any government, political party
or election authority. Political party names and symbols
are included solely for interface demonstration purposes.

Neither version is intended for official elections,
binding voting decisions or sensitive personal information.

## Developer

**Reyaansh Singh**

- GitHub: https://github.com/reyzsh
- Repository: https://github.com/reyzsh/Secure-Voting-System
- Live Demo: https://reyzsh.github.io/Secure-Voting-System/

## License

Distributed under the license included in this repository.

See [LICENSE](LICENSE) for details.

---

<p align="center">
    <strong>SecureVote</strong>
    <br>
    Exploring the intersection of technology,
    authentication and electronic voting.
</p>

<p align="center">
    Developed by Reyaansh Singh
</p>
