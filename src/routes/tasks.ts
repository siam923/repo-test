import { Router } from 'express';
import { Task } from '../models/task.js';

const router = Router();

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\$&');
}

// List tasks
router.get('/', async (req, res) => {
  const tasks = await Task.find().populate('assignee createdBy');
  res.json(tasks);
});

// Get task by ID
router.get('/:id', async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json(task);
});

// Create task
router.post('/', async (req, res) => {
  const { title, description, status, assignee, priority, dueDate } = req.body;

  const task = await Task.create({
    title, description, status, assignee, priority, dueDate,
    createdBy: req.user?.userId,
  });
  res.status(201).json(task);
});

// Update task
router.put('/:id', async (req, res) => {
  const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json(task);
});

// Delete task
router.delete('/:id', async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });

  await Task.deleteOne({ _id: task._id });
  res.status(204).send();
});

// Search
router.get('/search', async (req, res) => {
  const query = req.query.q as string;
  const escapedQuery = escapeRegex(query);
  const tasks = await Task.find({ title: { $regex: escapedQuery } });
  res.json(tasks);
});

export default router;
