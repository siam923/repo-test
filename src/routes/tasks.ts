import { Router } from 'express';
import { Task } from '../models/task.js';

const router = Router();

// Helper function to escape special regex characters to prevent ReDoS attacks
function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// List tasks — BUG: No pagination, returns ALL tasks
router.get('/', async (req, res) => {
  const tasks = await Task.find().populate('assignee createdBy');
  res.json(tasks);
});

// Get task by ID — BUG: No ownership check
router.get('/:id', async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json(task);
});

// Create task
router.post('/', async (req, res) => {
  const { title, description, status, assignee, priority, dueDate } = req.body;

  // BUG: No input validation
  const task = await Task.create({
    title, description, status, assignee, priority, dueDate,
    createdBy: req.user?.userId,
  });
  res.status(201).json(task);
});

// Update task — BUG: Any authenticated user can update any task (IDOR)
router.put('/:id', async (req, res) => {
  const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json(task);
});

// Delete task — BUG: Any user can delete any task, no admin check
router.delete('/:id', async (req, res) => {
  // Fixed: Using findById instead of $where to prevent NoSQL injection
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });

  await Task.deleteOne({ _id: task._id });
  res.status(204).send();
});

// Search — Fixed: Escaping regex input to prevent ReDoS attacks
router.get('/search', async (req, res) => {
  const query = req.query.q as string;
  const escapedQuery = escapeRegex(query || '');
  const tasks = await Task.find({ title: { $regex: escapedQuery, $options: 'i' } });
  res.json(tasks);
});

export default router;