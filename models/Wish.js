const mongoose = require('mongoose');

const wishSchema = new mongoose.Schema({
  celebrationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Celebration',
    required: true
  },
  senderName: {
    type: String,
    required: [true, 'Your name is required'],
    trim: true
  },
  relationship: {
    type: String,
    trim: true,
    default: 'Friend'
  },
  message: {
    type: String,
    required: [true, 'Message is required'],
    trim: true
  },
  isApproved: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Wish', wishSchema);
