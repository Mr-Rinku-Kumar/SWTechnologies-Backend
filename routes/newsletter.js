const express = require('express');
const { body, validationResult } = require('express-validator');
const { Newsletter } = require('../database');

const router = express.Router();

router.post('/subscribe', [
    body('email').isEmail().withMessage('Valid email is required')
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    
    try {
        const { email } = req.body;
        const existing = await Newsletter.findOne({ email });
        
        if (existing) {
            return res.status(400).json({ message: 'You are already subscribed' });
        }
        
        await Newsletter.create({ email });
        res.json({ success: true, message: 'Subscribed successfully!' });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;