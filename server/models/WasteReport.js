const mongoose = require('mongoose');

const wasteReportSchema = new mongoose.Schema({
  area: {
    type: String,
    required: [true, 'Area is required'],
    trim: true,
  },
  landmark: {
    type: String,
    required: [true, 'Landmark is required'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    minlength: [10, 'Description must be at least 10 characters'],
    trim: true,
  },
  wasteType: {
    type: String,
    enum: ['Household', 'Plastic', 'Construction', 'Other'],
    required: [true, 'Waste type is required'],
  },
  status: {
    type: String,
    enum: ['Reported', 'In Progress', 'Collected'],
    default: 'Reported',
  },
  reportedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('WasteReport', wasteReportSchema);