const express = require('express');
const { body, validationResult } = require('express-validator');
const { Quote } = require('../database');

const router = express.Router();

// POST /api/quote - Save quote request
router.post('/', [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('phone').trim().notEmpty().withMessage('Phone is required'),
    body('serviceRequired').trim().notEmpty().withMessage('Service is required'),
    body('budget').trim().notEmpty().withMessage('Budget is required'),
    body('message').trim().notEmpty().withMessage('Message is required')
], async (req, res) => {
    console.log('📝 POST /api/quote - Request received');
    console.log('Body:', req.body);
    
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        console.log('❌ Validation failed:', errors.array());
        return res.status(400).json({ 
            success: false,
            errors: errors.array() 
        });
    }
    
    try {
        const quote = await Quote.create({
            name: req.body.name,
            email: req.body.email,
            phone: req.body.phone,
            serviceRequired: req.body.serviceRequired,
            budget: req.body.budget,
            message: req.body.message
        });
        
        console.log('✅ Quote saved with ID:', quote._id);
        
        res.status(201).json({
            success: true,
            message: 'Quote request sent successfully!',
            data: quote
        });
    } catch (error) {
        console.error('❌ Database error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
});

module.exports = router;