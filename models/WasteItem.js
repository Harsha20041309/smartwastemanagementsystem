const mongoose = require('mongoose');

const wasteItemSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add a name'],
        unique: true,
        trim: true,
        lowercase: true
    },
    category: {
        type: String,
        required: [true, 'Please add a category'],
        enum: ['Dry', 'Wet', 'Recyclable', 'Hazardous']
    },
    description: {
        type: String,
        default: ''
    },
    impact: {
        type: String,
        default: 'Environmental impact is significant. Dispose carefully.'
    },
    risks: {
        type: String,
        default: 'Pollution, Health hazards.'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('WasteItem', wasteItemSchema);
