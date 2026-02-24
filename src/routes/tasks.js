const express = require('express');
const router = express.Router();
const TaskStore = require('../models/taskStore');

// GET /api/tasks — List all tasks (supports ?completed=true/false filter)
router.get('/', (req, res) => {
  let tasks = TaskStore.getAll();

  if (req.query.completed !== undefined) {
    const completed = req.query.completed === 'true';
    tasks = tasks.filter(t => t.completed === completed);
  }

  res.json({ count: tasks.length, tasks });
});

// GET /api/tasks/:id — Get a single task
router.get('/:id', (req, res) => {
  const task = TaskStore.getById(req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json(task);
});

// POST /api/tasks — Create a new task
router.post('/', (req, res) => {
  const { title, description, priority } = req.body;

  if (!title || typeof title !== 'string' || title.trim().length === 0) {
    return res.status(400).json({ error: 'Title is required and must be a non-empty string' });
  }

  const validPriorities = ['low', 'medium', 'high'];
  if (priority && !validPriorities.includes(priority)) {
    return res.status(400).json({ error: `Priority must be one of: ${validPriorities.join(', ')}` });
  }

  const task = TaskStore.create({ title: title.trim(), description, priority });
  res.status(201).json(task);
});

// PUT /api/tasks/:id — Update a task
router.put('/:id', (req, res) => {
  const updated = TaskStore.update(req.params.id, req.body);
  if (!updated) return res.status(404).json({ error: 'Task not found' });
  res.json(updated);
});

// DELETE /api/tasks/:id — Delete a task
router.delete('/:id', (req, res) => {
  const deleted = TaskStore.delete(req.params.id);
  if (!deleted) return res.status(404).json({ error: 'Task not found' });
  res.status(204).send();
});

module.exports = router;
