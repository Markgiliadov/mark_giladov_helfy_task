const PRIORITIES = ['low', 'medium', 'high']

const validateTask = (req, res, next) => {
  const { title, description = '', priority = 'medium', completed } = req.body || {}
  const errors = []

  if (typeof title !== 'string' || !title.trim()) {
    errors.push('Title is required')
  } else if (title.length > 100) {
    errors.push('Title must be 100 characters or less')
  }

  if (typeof description !== 'string' || description.length > 500) {
    errors.push('Description must be text up to 500 characters')
  }

  if (!PRIORITIES.includes(priority)) {
    errors.push('Priority must be low, medium or high')
  }

  if (completed !== undefined && typeof completed !== 'boolean') {
    errors.push('Completed must be true or false')
  }

  if (errors.length > 0) {
    return res.status(400).json({ error: 'Validation failed', details: errors })
  }

  req.task = { title: title.trim(), description: description.trim(), priority, completed }
  next()
}

module.exports = validateTask
