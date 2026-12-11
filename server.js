const express = require('express');
const path = require('path');
const fs = require('fs');
const bcrypt = require('bcryptjs');
const session = require('express-session');
const helmet = require('helmet');
const { rateLimit } = require('express-rate-limit');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3000;
const isProduction = process.env.NODE_ENV === 'production';

if (isProduction && !process.env.SESSION_SECRET) {
    throw new Error('SESSION_SECRET is required');
}

if (isProduction) {
    app.set('trust proxy', 1);
}

app.use(helmet({
    contentSecurityPolicy: false
}));

app.use(express.json({ limit: '16kb' }));

app.use(session({
    secret: process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex'),
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: isProduction,
        sameSite: 'strict',
        maxAge: 60 * 60 * 1000
    }
}));

app.use('/images', express.static(
    path.join(__dirname, 'images')
));

app.use('/api', (req, res, next) => {
    res.set('Cache-Control', 'no-store');

    if (req.method === 'POST' && !req.is('application/json')) {
        return res.status(415).json({
            message: 'JSON request required'
        });
    }

    next();
});

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 30,
    message: {
        message: 'Too many attempts. Try again later.'
    }
});

const usersDbPath = path.join(__dirname, 'users.json');

if (!fs.existsSync(usersDbPath)) {
    fs.writeFileSync(usersDbPath, '[]');
}

function readUsers() {
    return JSON.parse(fs.readFileSync(usersDbPath, 'utf8'));
}

function writeUsers(users) {
    const tempPath = usersDbPath + '.tmp';
    fs.writeFileSync(tempPath, JSON.stringify(users, null, 2));
    fs.renameSync(tempPath, usersDbPath);
}

function requireAuth(req, res, next) {
    if (!req.session.userId) {
        return res.status(401).json({
            message: 'Please log in first'
        });
    }
    next();
}

function clean(value) {
    return typeof value === 'string' ? value.trim() : '';
}

function publicUser(user) {
    return {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        username: user.username
    };
}

app.post('/api/check-username', (req, res) => {
    const username = clean(req.body.username);

    if (username.length < 3 || username.length > 50) {
        return res.json({ available: false });
    }

    const exists = readUsers().some(user =>
        user.username.toLowerCase() === username.toLowerCase()
    );

    res.json({ available: !exists });
});

app.post('/api/signup', authLimiter, async (req, res) => {
    try {
        const firstName = clean(req.body.firstName);
        const middleName = clean(req.body.middleName);
        const lastName = clean(req.body.lastName);
        const username = clean(req.body.username);
        const password = req.body.password;

        if (firstName.length < 2 || firstName.length > 80) {
            return res.status(400).json({
                message: 'Invalid first name',
                field: 'firstName'
            });
        }

        if (lastName.length < 2 || lastName.length > 80) {
            return res.status(400).json({
                message: 'Invalid last name',
                field: 'lastName'
            });
        }

        if (middleName.length > 80) {
            return res.status(400).json({
                message: 'Invalid middle name',
                field: 'middleName'
            });
        }

        if (username.length < 3 || username.length > 50) {
            return res.status(400).json({
                message: 'Invalid username',
                field: 'username'
            });
        }

        if (
            typeof password !== 'string' ||
            password.length < 8 ||
            Buffer.byteLength(password, 'utf8') > 72 ||
            !/[A-Z]/.test(password) ||
            !/[a-z]/.test(password) ||
            !/[0-9]/.test(password) ||
            !/[^a-zA-Z0-9\s]/.test(password)
        ) {
            return res.status(400).json({
                message: 'Password does not meet requirements',
                field: 'password'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const users = readUsers();

        if (users.some(user =>
            user.username.toLowerCase() === username.toLowerCase()
        )) {
            return res.status(400).json({
                message: 'Username already taken',
                field: 'username'
            });
        }

        const newUser = {
            id: crypto.randomUUID(),
            firstName,
            middleName,
            lastName,
            username,
            password: hashedPassword,
            createdAt: new Date().toISOString(),
            hasVoted: false,
            partyVoted: null,
            votedAt: null
        };

        users.push(newUser);
        writeUsers(users);

        res.status(201).json({
            message: 'Account created successfully',
            user: publicUser(newUser)
        });

    } catch (error) {
        console.error('Signup error:', error);
        res.status(500).json({
            message: 'An error occurred during signup'
        });
    }
});

app.post('/api/login', authLimiter, async (req, res) => {
    try {
        const username = clean(req.body.username);
        const password = req.body.password;

        if (!username || typeof password !== 'string' ||
            Buffer.byteLength(password, 'utf8') > 72) {
            return res.status(400).json({
                message: 'Invalid username or password'
            });
        }

        const user = readUsers().find(u =>
            u.username.toLowerCase() === username.toLowerCase()
        );

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({
                message: 'Invalid username or password'
            });
        }

        req.session.regenerate(error => {
            if (error) {
                return res.status(500).json({
                    message: 'Login failed'
                });
            }

            req.session.userId = user.id;

            req.session.save(error => {
                if (error) {
                    return res.status(500).json({
                        message: 'Login failed'
                    });
                }

                res.json({
                    message: 'Login successful',
                    user: publicUser(user)
                });
            });
        });

    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({
            message: 'An error occurred during login'
        });
    }
});

app.get('/api/voting-status', requireAuth, (req, res) => {
    const user = readUsers().find(u =>
        u.id === req.session.userId
    );

    if (!user) {
        return res.status(404).json({
            message: 'User not found'
        });
    }

    res.json({
        hasVoted: user.hasVoted || false,
        partyVoted: user.partyVoted || null
    });
});

const validParties = [
    'bjp',
    'congress',
    'aap',
    'samajwadi',
    'bsp',
    'npp'
];

app.post('/api/vote', requireAuth, (req, res) => {
    const { partyId } = req.body;
    const userId = req.session.userId;

    if (!validParties.includes(partyId)) {
        return res.status(400).json({
            message: 'Invalid party selection'
        });
    }

    const users = readUsers();
    const user = users.find(u => u.id === userId);

    if (!user) {
        return res.status(404).json({
            message: 'User not found'
        });
    }

    if (user.hasVoted) {
        return res.status(400).json({
            message: 'You have already voted.',
            hasVoted: true,
            partyVoted: user.partyVoted
        });
    }

    user.hasVoted = true;
    user.partyVoted = partyId;
    user.votedAt = new Date().toISOString();

    writeUsers(users);

    res.json({
        message: 'Vote recorded successfully',
        partyVoted: partyId
    });
});

app.post('/api/logout', (req, res) => {
    req.session.destroy(error => {
        if (error) {
            return res.status(500).json({
                message: 'Logout failed'
            });
        }

        res.clearCookie('connect.sid');

        res.json({
            message: 'Logged out successfully'
        });
    });
});

app.get(['/', '/login.html'], (req, res) => {
    res.sendFile(path.join(__dirname, 'login.html'));
});

app.get(['/signup', '/signup.html'], (req, res) => {
    res.sendFile(path.join(__dirname, 'signup.html'));
});

app.get(['/terms', '/terms.html'], (req, res) => {
    res.sendFile(path.join(__dirname, 'terms.html'));
});

app.get(['/voting', '/voting.html'], (req, res) => {
    if (!req.session.userId) {
        return res.redirect('/');
    }

    res.set('Cache-Control', 'no-store');
    res.sendFile(path.join(__dirname, 'voting.html'));
});

app.get(['/thank-you', '/thank-you.html'], (req, res) => {
    res.sendFile(path.join(__dirname, 'thank-you.html'));
});

app.use((req, res) => {
    res.status(404).send('Page not found');
});

app.use((error, req, res, next) => {
    console.error(error);

    res.status(500).json({
        message: 'Internal server error'
    });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`SecureVote running on port ${PORT}`);
});