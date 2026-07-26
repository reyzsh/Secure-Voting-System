const express = require('express');
const path = require('path');
const fs = require('fs');
const bcrypt = require('bcryptjs');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files (HTML, CSS, images)
app.use(express.static(path.join(__dirname)));

// Users database file
const usersDbPath = path.join(__dirname, 'users.json');

// Initialize users database if it doesn't exist
if (!fs.existsSync(usersDbPath)) {
    fs.writeFileSync(usersDbPath, JSON.stringify([], null, 2));
}

// Read users from database
function readUsers() {
    try {
        const data = fs.readFileSync(usersDbPath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
}

// Write users to database
function writeUsers(users) {
    fs.writeFileSync(usersDbPath, JSON.stringify(users, null, 2));
}

// Check if username exists
app.post('/api/check-username', (req, res) => {
    const { username } = req.body;

    if (!username || username.trim().length < 3) {
        return res.json({ available: false });
    }

    const users = readUsers();
    const exists = users.some(user => user.username.toLowerCase() === username.toLowerCase());

    res.json({ available: !exists });
});

// Signup endpoint
app.post('/api/signup', async (req, res) => {
    try {
        const { firstName, middleName, lastName, username, password } = req.body;

        // Validation
        if (!firstName || firstName.trim().length < 2) {
            return res.status(400).json({ 
                message: 'First name must be at least 2 characters',
                field: 'firstName'
            });
        }

        if (!lastName || lastName.trim().length < 2) {
            return res.status(400).json({ 
                message: 'Last name must be at least 2 characters',
                field: 'lastName'
            });
        }

        if (!username || username.trim().length < 3) {
            return res.status(400).json({ 
                message: 'Username must be at least 3 characters',
                field: 'username'
            });
        }

        // Password validation
        const passwordRules = {
            uppercase: /[A-Z]/.test(password),
            lowercase: /[a-z]/.test(password),
            number: /[0-9]/.test(password),
            symbol: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password),
            length: password.length >= 8
        };

        if (!passwordRules.uppercase || !passwordRules.lowercase || 
            !passwordRules.number || !passwordRules.symbol || !passwordRules.length) {
            return res.status(400).json({ 
                message: 'Password must contain uppercase, lowercase, number, symbol, and be at least 8 characters',
                field: 'password'
            });
        }

        // Check if username exists
        const users = readUsers();
        if (users.some(user => user.username.toLowerCase() === username.toLowerCase())) {
            return res.status(400).json({ 
                message: 'Username already taken',
                field: 'username'
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        const newUser = {
            id: Date.now().toString(),
            firstName: firstName.trim(),
            middleName: middleName.trim(),
            lastName: lastName.trim(),
            username: username.trim(),
            password: hashedPassword,
            createdAt: new Date().toISOString(),
            hasVoted: false,
            partyVoted: null,
            votedAt: null
        };

        // Add user to database
        users.push(newUser);
        writeUsers(users);

        console.log(`✅ New user registered: ${username}`);

        res.status(201).json({ 
            message: 'Account created successfully',
            user: {
                id: newUser.id,
                firstName: newUser.firstName,
                lastName: newUser.lastName,
                username: newUser.username
            }
        });
    } catch (error) {
        console.error('Signup error:', error);
        res.status(500).json({ message: 'An error occurred during signup' });
    }
});

// Login endpoint
app.post('/api/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ message: 'Username and password are required' });
        }

        // Find user
        const users = readUsers();
        const user = users.find(u => u.username.toLowerCase() === username.toLowerCase());

        if (!user) {
            return res.status(401).json({ message: 'Invalid username or password' });
        }

        // Compare passwords
        const passwordMatch = await bcrypt.compare(password, user.password);

        if (!passwordMatch) {
            return res.status(401).json({ message: 'Invalid username or password' });
        }

        console.log(`✅ User logged in: ${username}`);

        res.json({ 
            message: 'Login successful',
            user: {
                id: user.id,
                firstName: user.firstName,
                lastName: user.lastName,
                username: user.username
            }
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'An error occurred during login' });
    }
});

// Check voting status
app.get('/api/voting-status', (req, res) => {
    const userId = req.query.userId;

    if (!userId) {
        return res.status(400).json({ message: 'User ID is required' });
    }

    const users = readUsers();
    const user = users.find(u => u.id === userId);

    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }

    res.json({
        hasVoted: user.hasVoted || false,
        partyVoted: user.partyVoted || null
    });
});

// Cast vote endpoint
app.post('/api/vote', (req, res) => {
    const { userId, partyId } = req.body;

    if (!userId || !partyId) {
        return res.status(400).json({ message: 'User ID and party ID are required' });
    }

    const users = readUsers();
    const userIndex = users.findIndex(u => u.id === userId);

    if (userIndex === -1) {
        return res.status(404).json({ message: 'User not found' });
    }

    // Check if user has already voted
    if (users[userIndex].hasVoted) {
        return res.status(400).json({ 
            message: 'You have already voted. You cannot vote again.',
            hasVoted: true,
            partyVoted: users[userIndex].partyVoted
        });
    }

    // Record the vote
    users[userIndex].hasVoted = true;
    users[userIndex].partyVoted = partyId;
    users[userIndex].votedAt = new Date().toISOString();

    writeUsers(users);

    console.log(`✅ Vote recorded: User ${userId} voted for party ${partyId}`);

    res.json({
        message: 'Vote recorded successfully',
        partyVoted: partyId
    });
});

// Serve the login page at root
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'login.html'));
});

// Serve the signup page
app.get('/signup', (req, res) => {
    res.sendFile(path.join(__dirname, 'signup.html'));
});

// Serve the terms and conditions page
app.get('/terms', (req, res) => {
    res.sendFile(path.join(__dirname, 'terms.html'));
});

// Serve the voting page
app.get('/voting', (req, res) => {
    res.sendFile(path.join(__dirname, 'voting.html'));
});

// Serve the thank you page
app.get('/thank-you', (req, res) => {
    res.sendFile(path.join(__dirname, 'thank-you.html'));
});

// Redirect any other routes to home
app.get('*', (req, res) => {
    res.redirect('/');
});

// Start server
app.listen(PORT, () => {
    console.log(`🔓 Voting System Server running on http://localhost:${PORT}`);
    console.log(`📝 Signup: http://localhost:${PORT}/signup`);
    console.log(`📋 Terms: http://localhost:${PORT}/terms`);
    console.log(`Press Ctrl+C to stop the server`);
});
