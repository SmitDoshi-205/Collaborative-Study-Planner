const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Schedule = require('../models/Schedule');

// Get all schedules for user
router.get('/', auth, async (req, res) => {
  try {
    const schedules = await Schedule.find({ user: req.user.id }).sort({ date: 1 });
    res.json(schedules);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Create schedule
router.post('/', auth, async (req, res) => {
  try {
    const schedule = new Schedule({ ...req.body, user: req.user.id });
    await schedule.save();
    res.json(schedule);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Update schedule
router.put('/:id', auth, async (req, res) => {
  try {
    let schedule = await Schedule.findById(req.params.id);
    if (!schedule) return res.status(404).json({ msg: 'Not found' });
    if (schedule.user.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });

    schedule = await Schedule.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(schedule);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Delete schedule
router.delete('/:id', auth, async (req, res) => {
  try {
    const schedule = await Schedule.findById(req.params.id);
    if (!schedule) return res.status(404).json({ msg: 'Not found' });
    if (schedule.user.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });

    await schedule.deleteOne();
    res.json({ msg: 'Removed' });
  } catch (err) {
    res.status(500).send('Server error');
  }
});

module.exports = router;