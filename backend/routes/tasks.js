const express = require('express')
const store = require('../data/taskStore')
const validateId = require('../middleware/validateId')
const validateTask = require('../middleware/validateTask')

const router = express.Router()

router.get('/', (req, res) => {
  res.json(store.getAll())
})

router.post('/', validateTask, (req, res) => {
  const task = store.create(req.task)
  res.status(201).json(task)
})

router.put('/:id', validateId, validateTask, (req, res) => {
  const task = store.update(req.id, req.task)
  if (!task) return res.status(404).json({ error: 'Task not found' })
  res.json(task)
})

router.delete('/:id', validateId, (req, res) => {
  const deleted = store.remove(req.id)
  if (!deleted) return res.status(404).json({ error: 'Task not found' })
  res.status(204).send()
})

router.patch('/:id/toggle', validateId, (req, res) => {
  const task = store.toggle(req.id)
  if (!task) return res.status(404).json({ error: 'Task not found' })
  res.json(task)
})

module.exports = router
