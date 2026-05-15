const mongoose = require('mongoose');

const bundleSchema = new mongoose.Schema({
  network: {
    type: String,
    required: [true, 'Network is required'],
    enum: ['MTN', 'Telecel', 'AirtelTigo']
  },
  dataSize: {
    type: String,
    required: [true, 'Data size is required'],
    trim: true
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price cannot be negative']
  },
  validity: {
    type: String,
    default: '30 days'
  },
  description: {
    type: String,
    trim: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  order: {
    type: Number,
    default: 0
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin'
  },
  updatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin'
  }
}, {
  timestamps: true
});

// Index for faster queries
bundleSchema.index({ network: 1, isActive: 1 });

module.exports = mongoose.model('Bundle', bundleSchema);
