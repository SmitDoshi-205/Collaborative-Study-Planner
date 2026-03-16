const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const StudyGroup = require('../models/StudyGroup');

// Get all groups
router.get('/', auth, async (req, res) => {
  try {
    const groups = await StudyGroup.find({ members: req.user.id }).populate('members', 'name email');
    res.json(groups);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Create group
router.post('/', auth, async (req, res) => {
  try {
    const group = new StudyGroup({
      ...req.body,
      creator: req.user.id,
      members: [req.user.id]
    });
    await group.save();
    res.json(group);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Join group
router.put('/join/:id', auth, async (req, res) => {
  try {
    const group = await StudyGroup.findById(req.params.id);
    if (!group) return res.status(404).json({ msg: 'Group not found' });
    if (group.members.includes(req.user.id)) return res.status(400).json({ msg: 'Already a member' });

    group.members.push(req.user.id);
    await group.save();
    res.json(group);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

module.exports = router;