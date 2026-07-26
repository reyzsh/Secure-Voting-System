# Blockchain Voting System - Login Page

A Node.js web server serving a secure login page for the blockchain voting system.

## Project Structure

```
├── server.js          # Node.js Express server
├── login.html         # Login page HTML
├── images/            # User ID image
├── package.json       # Project dependencies
└── README.md          # This file
```

## Installation & Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Server
```bash
npm start
```

The server will start on `http://localhost:3000`

### 3. Access the Login Page
Open your browser and go to: **http://localhost:3000**

## Features

✅ Modern, responsive login page  
✅ Circular USER ID profile image  
✅ Username input with low-opacity placeholder  
✅ Password input with visibility toggle  
✅ Login button  
✅ Sign Up link  
✅ Terms and Conditions footer  

## Technology Stack

- **Backend:** Node.js with Express.js
- **Frontend:** HTML, CSS, Vanilla JavaScript
- **Server Port:** 3000 (configurable via PORT environment variable)

## Next Steps

- Implement backend authentication API endpoints
- Connect to MongoDB database
- Integrate Ethereum blockchain functionality
- Add smart contracts for voting logic

## Notes

- The login page is served as static content
- Images are served from the `images/` folder
- All styling and functionality is client-side
