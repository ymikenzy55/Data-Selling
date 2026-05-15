const mongoose = require('mongoose');

const networkSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Network name is required'],
    enum: ['MTN', 'Telecel', 'AirtelTigo'],
    unique: true
  },
  displayName: {
    type: String,
    required: true
  },
  logo: {
    type: String,
    required: true
  },
  color: {
    type: String,
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  order: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Network', networkSchema);
