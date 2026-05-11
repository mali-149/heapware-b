const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
const User = require('../models/user');

// JWT secret key
const JWT_SECRET = 'yourSecretKey'; // You should load this from environment variables in production

// Nodemailer transporter setup
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,  // Your email address
        pass: process.env.EMAIL_PASS,  // Your email password or app password
    },
});

// Known disposable email domains
const disposableEmailDomains = [
    'tempmail.com',
    'mailinator.com',
    'guerrillamail.com',
    '10minutemail.com',
    'yopmail.com',
    // Add other known disposable email domains here
];

// Send email function
const sendEmail = (to, subject, text, html) => {
    const mailOptions = {
        from: process.env.EMAIL_USER,  // Your email address
        to,
        subject,
        text,
        html,
    };
    return transporter.sendMail(mailOptions);
};

// Email format validation (basic regex)
const isValidEmailFormat = (email) => {
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    return emailRegex.test(email);
};

// Check if email is from a disposable domain
const isDisposableEmail = (email) => {
    const domain = email.split('@')[1];
    return disposableEmailDomains.includes(domain);
};

// Register User (No email verification)
const registerUser = async (req, res) => {
    try {
        const { name, email, password, age } = req.body;

        // Validate email format
        if (!isValidEmailFormat(email)) {
            return res.status(400).json({ message: 'Invalid email format' });
        }

        // Check for disposable email domain
        if (isDisposableEmail(email)) {
            return res.status(400).json({ message: 'Disposable email addresses are not allowed' });
        }

        // Check if user already exists
        const userExists = await User.findOne({ email });
        if (userExists) return res.status(400).json({ message: 'User already exists' });

        // Save password as plain text (not recommended)
        const newUser = new User({
            name,
            email,
            password,  // Save password in plain text (not secure)
            age,
        });

        await newUser.save();

        // Send welcome email
        const subject = 'Welcome to Heapware';
        const text = `Hello ${name},\n\nThank you for registering on our platform. We are excited to have you onboard!`;
        const html = `<h2>Hello ${name},</h2><p>Thank you for registering on our platform. We are excited to have you onboard!</p>`;
        await sendEmail(email, subject, text, html);

        res.status(201).json({ message: 'User registered successfully.' });
    } catch (error) {
        console.error('Error in registerUser:', error);
        res.status(500).json({ message: 'Server error.' });
    }
};

// Login User
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: 'User not found' });

        // Directly compare passwords (since it's stored in plain text)
        if (password !== user.password) return res.status(400).json({ message: 'Invalid credentials' });

        const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '1h' });

        // Send login notification email (optional)
        const subject = 'Login Notification';
        const text = `Hello ${user.name},\n\nYou have successfully logged into your account. If this was not you, please reset your password.`;
        const html = `<h2>Hello ${user.name},</h2><p>You have successfully logged into your account. If this was not you, please reset your password.</p>`;
        await sendEmail(user.email, subject, text, html);

        res.json({
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });
    } catch (error) {
        console.error('Error in loginUser:', error);
        res.status(500).json({ message: 'Server error.' });
    }
};

// Forgot Password - Send Password via Email
const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;

        // Check if user exists in the database
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: 'User not found' });

        // Send the plain-text password in the email
        const subject = 'Password Information Request';
        const text = `Hello ${user.name},\n\nHere is your password:\n\n${user.password}\n\nPlease keep this password secure.`;
        const html = `<h2>Hello ${user.name},</h2><p>Here is your password:</p><pre>${user.password}</pre><p>Please keep this password secure.</p>`;

        // Send the email with plain text password
        await sendEmail(user.email, subject, text, html);

        // Send response
        res.status(200).json({
            message: 'Password has been sent to your email.',
        });
    } catch (error) {
        console.error('Error in forgotPassword:', error);
        res.status(500).json({ message: 'Server error.' });
    }
};

// Reset Password
const resetPassword = async (req, res) => {
    try {
        const { token, newPassword } = req.body;

        const decoded = jwt.verify(token, JWT_SECRET);
        const user = await User.findById(decoded.userId);
        if (!user) return res.status(400).json({ message: 'User not found' });

        user.password = newPassword;  // Save password as plain text (not secure)
        await user.save();

        res.status(200).json({ message: 'Password has been reset successfully.' });
    } catch (error) {
        console.error('Error in resetPassword:', error);
        res.status(500).json({ message: 'Server error.' });
    }
};

module.exports = { registerUser, loginUser, forgotPassword, resetPassword };
