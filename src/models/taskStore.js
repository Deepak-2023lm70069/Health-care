const { v4: uuidv4 } = require('uuid');

// In-memory task store
const tasks = new Map();

// Seed some sample tasks
const seed = [
  { title: 'neuro surgent', description: 'neuro operations', priority: 'high' },
  { title: 'kidney surgent', description: 'kidney operations', priority: 'medium' },
];
seed.forEach(t => {
  const id = uuidv4();
  tasks.set(id, { id, ...t, completed: false, createdAt: new Date().toISOString() });
});

const TaskStore = {
  getAll()        { return [...tasks.values()]; },
  getById(id)     { return tasks.get(id) || null; },
  create(data) {
    const id = uuidv4();
    const task = {
      id,
      title: data.title,
      description: data.description || '',
      priority: data.priority || 'medium',
      completed: false,
      createdAt: new Date().toISOString(),
    };
    tasks.set(id, task);
    return task;
  },
  update(id, data) {
    const task = tasks.get(id);
    if (!task) return null;
    const updated = { ...task, ...data, id, updatedAt: new Date().toISOString() };
    tasks.set(id, updated);
    return updated;
  },
  delete(id) {
    return tasks.delete(id);
  }
};

module.exports = TaskStore;
