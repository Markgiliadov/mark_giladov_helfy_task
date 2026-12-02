const validateId = (req, res, next) => {
  const id = Number(req.params.id)
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ error: 'Invalid task id' })
  }
  req.id = id
  next()
}

module.exports = validateId
