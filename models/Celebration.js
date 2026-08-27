const mongoose = require('mongoose');
const slugify = require('slugify');

const celebrationSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Celebration title is required'],
    trim: true
  },
  occasionType: {
    type: String,
    enum: ['Birthday', 'Marriage', 'Anniversary', 'Engagement', 'Graduation', 'Other'],
    default: 'Birthday'
  },
  celebrantName: {
    type: String,
    required: [true, 'Celebrant name is required'],
    trim: true
  },
  eventDate: {
    type: Date,
    required: [true, 'Event date is required']
  },
  location: {
    type: String,
    trim: true,
    default: ''
  },
  whatsappNumber: {
    type: String,
    trim: true,
    default: ''
  },
  description: {
    type: String,
    trim: true,
    default: ''
  },
  coverImage: {
    type: String,
    default: '/uploads/default-cover.jpg'
  },
  slug: {
    type: String,
    unique: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Auto-generate slug before validation
celebrationSchema.pre('validate', function (next) {
  if (this.title && !this.slug) {
    this.slug = slugify(this.title, { lower: true, strict: true }) + '-' + Math.floor(1000 + Math.random() * 9000);
  }
  next();
});

module.exports = mongoose.model('Celebration', celebrationSchema);
