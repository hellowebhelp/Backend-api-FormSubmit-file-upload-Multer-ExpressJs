const express = require('express');
const router = express.Router();
const Leads = require('../models/collectionSchema');
const upload = require('../middleware/upload');


// ─────────────────────────────────────────
// ①  POST /api/formSubmit
// ─────────────────────────────────────────

router.post('/formSubmit', upload.single('file'), async (req, res) => {
    try {
        console.log(req.body);
        console.log(req.file); // multer puts file info here

        const { fullName, email, category, title, description } = req.body;

        const newTicket = new Leads({
            fullName,
            email,
            category,
            title,
            description,
            attachments: req.file
                ? [{
                    filename: req.file.filename,       // e.g. 1716123456789-screenshot.png
                    mimetype: req.file.mimetype,       // e.g. image/png
                    size: req.file.size,           // bytes
                    url: `/uploads/${req.file.filename}`, // access URL
                }]
                : [],
        });

        await newTicket.save();

        res.status(201).json({
            success: true,
            message: 'Ticket submitted successfully',
            data: newTicket,
        });

    } catch (error) {
        console.log(error); // ✅ what does this print in terminal?
        if (error.name === 'ValidationError') {
            const errors = Object.values(error.errors).map(e => e.message);
            return res.status(400).json({ success: false, message: 'Validation failed', errors });
        }
        res.status(500).json({ success: false, message: error.message }); // ✅ changed this
    }
});

module.exports = router;
