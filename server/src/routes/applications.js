import { Router } from 'express';
import mongoose from 'mongoose';
import Application from '../models/Application.js';
import { STATUSES, validateApplication, escapeRegex } from '../validation/application.js';

const router = Router();

// Express 5 forwards errors from async handlers to the error middleware.

router.param('id', (req, res, next, id) => {
  if (!mongoose.isValidObjectId(id)) return res.status(400).json({ message: 'Invalid id' });
  next();
});

function requireValidBody(req, res, next) {
  const { data, errors } = validateApplication(req.body);
  if (Object.keys(errors).length) {
    return res.status(400).json({ message: 'Validation failed', errors });
  }
  req.application = data;
  next();
}

router.get('/', async (req, res) => {
  const { status, search } = req.query;
  const filter = {};
  if (STATUSES.includes(status)) filter.status = status;
  if (typeof search === 'string' && search.trim()) {
    const pattern = new RegExp(escapeRegex(search.trim()), 'i');
    filter.$or = [{ company: pattern }, { role: pattern }];
  }
  res.json(await Application.find(filter).sort({ appliedOn: -1, createdAt: -1 }));
});

router.get('/stats', async (req, res) => {
  const groups = await Application.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]);
  const stats = Object.fromEntries(STATUSES.map((status) => [status, 0]));
  for (const { _id, count } of groups) stats[_id] = count;
  res.json(stats);
});

router.post('/', requireValidBody, async (req, res) => {
  res.status(201).json(await Application.create(req.application));
});

router.put('/:id', requireValidBody, async (req, res) => {
  const updated = await Application.findByIdAndUpdate(req.params.id, req.application, {
    returnDocument: 'after',
    runValidators: true,
  });
  if (!updated) return res.status(404).json({ message: 'Application not found' });
  res.json(updated);
});

router.delete('/:id', async (req, res) => {
  const deleted = await Application.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ message: 'Application not found' });
  res.status(204).end();
});

export default router;
