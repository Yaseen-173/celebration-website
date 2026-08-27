const mongoose = require('mongoose');

const photoSchema = new mongoose.Schema({
  celebrationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Celebration',
    required: true
  },
  imageUrl: {
    type: String,
    required: [true, 'Image path is required']
  },
  caption: {
    type: String,
    trim: true,
    default: ''
  },
  uploadedBy: {
    type: String,
    trim: true,
    default: 'Guest'
  },
  isAdminUpload: {
    type: Boolean,
    default: false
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

module.exports = mongoose.model('Photo', photoSchema);
