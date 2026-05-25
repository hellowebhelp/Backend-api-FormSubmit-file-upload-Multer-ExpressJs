// models/collectionSchema.js
const mongoose = require('mongoose');

// ✅ Step 1: define attachmentSchema first
const attachmentSchema = new mongoose.Schema(
    {
        filename: { type: String, required: true },
        mimetype: { type: String, required: true },
        size: { type: Number, required: true },
        url: { type: String, },
    },
    { _id: false }
);

// ✅ Step 2: use it in collectionSchema
const collectionSchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            required: [true, 'Full name is required'],
            trim: true,
            maxlength: [100, 'Full name must be 100 characters or fewer'],
        },

        email: {
            type: String,
            required: [true, 'Email is required'],
            trim: true,
            lowercase: true,
            match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address'],
            index: true,
        },

        category: {
            type: String,
            required: [true, 'Category is required'],
            index: true,
        },

        title: {
            type: String,
            required: [true, 'Ticket title is required'],
            trim: true,
            maxlength: [150, 'Title must be 150 characters or fewer'],
        },

        description: {
            type: String,
            required: [true, 'Description is required'],
            trim: true,
            maxlength: [5000, 'Description must be 5000 characters or fewer'],
        },

        attachments: [attachmentSchema],  // ✅ clean, correct
    },
    { timestamps: true }
);

module.exports = mongoose.model('lead', collectionSchema);