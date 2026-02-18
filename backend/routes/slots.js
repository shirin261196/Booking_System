import express from 'express';
import Slot from '../models/Slot.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/', async (req, res) => {
  try {
    const slots = await Slot.find({ user: req.user._id })
      .sort({ year: 1, month: 1, date: 1 })
      .lean();
    res.json(slots);
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to fetch slots' });
  }
});

router.post('/', async (req, res) => {
  try {
    const items = Array.isArray(req.body) ? req.body : [req.body];
    const slots = await Slot.insertMany(
      items.map(({ date, dayNumber, topicNumber, month, year }) => ({
        user: req.user._id,
        date,
        dayNumber,
        topicNumber,
        month,
        year,
      }))
    );
    res.status(201).json(slots);
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to save slots' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const slot = await Slot.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });
    if (!slot) return res.status(404).json({ message: 'Slot not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to delete slot' });
  }
});

export default router;
