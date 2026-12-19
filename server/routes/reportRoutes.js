const express = require('express');
const WasteReport = require('../models/WasteReport');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

// @route   POST /api/reports
// @desc    Create a new waste report (Logged-in User)
router.post('/', protect, async (req, res) => {
  try {
    const { area, landmark, description, wasteType } = req.body;

    const report = await WasteReport.create({
      area,
      landmark,
      description,
      wasteType,
      reportedBy: req.user._id,
    });

    res.status(201).json(report);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   GET /api/reports/my
// @desc    Get logged-in user's own reports
router.get('/my', protect, async (req, res) => {
  try {
    const reports = await WasteReport.find({ reportedBy: req.user._id }).sort({
      date: -1,
    });
    res.json(reports);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/reports
// @desc    Get all reports + optional status filter (Admin only)
router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const filter = {};
    if (req.query.status && req.query.status !== 'All') {
      filter.status = req.query.status;
    }

    const reports = await WasteReport.find(filter)
      .populate('reportedBy', 'name email')
      .sort({ date: -1 });

    res.json(reports);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/reports/:id
// @desc    Edit own report (User only, and only if status is "Reported")
router.put('/:id', protect, async (req, res) => {
  try {
    const report = await WasteReport.findById(req.params.id);

    if (!report) {
      return res.status(404).json({ message: 'Report not found' });
    }

    if (report.reportedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to edit this report' });
    }

    if (report.status !== 'Reported') {
      return res
        .status(400)
        .json({ message: 'You can only edit a report while its status is Reported' });
    }

    report.area = req.body.area || report.area;
    report.landmark = req.body.landmark || report.landmark;
    report.description = req.body.description || report.description;
    report.wasteType = req.body.wasteType || report.wasteType;

    const updatedReport = await report.save();
    res.json(updatedReport);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   PATCH /api/reports/:id/status
// @desc    Update report status (Admin only)
router.patch('/:id/status', protect, adminOnly, async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['Reported', 'In Progress', 'Collected'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status value' });
    }

    const report = await WasteReport.findById(req.params.id);
    if (!report) {
      return res.status(404).json({ message: 'Report not found' });
    }

    report.status = status;
    const updatedReport = await report.save();
    res.json(updatedReport);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   DELETE /api/reports/:id
// @desc    Delete report (Admin can delete any; User can delete own if status is "Reported")
router.delete('/:id', protect, async (req, res) => {
  try {
    const report = await WasteReport.findById(req.params.id);

    if (!report) {
      return res.status(404).json({ message: 'Report not found' });
    }

    if (req.user.role === 'admin') {
      await report.deleteOne();
      return res.json({ message: 'Report deleted by admin' });
    }

    if (report.reportedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this report' });
    }

    if (report.status !== 'Reported') {
      return res
        .status(400)
        .json({ message: 'You can only delete a report while its status is Reported' });
    }

    await report.deleteOne();
    res.json({ message: 'Report deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;