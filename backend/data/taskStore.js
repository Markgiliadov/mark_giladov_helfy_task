let tasks = [
  { id: 1, title: 'Write the README', description: 'Setup steps and API docs', completed: false, createdAt: new Date(), priority: 'low' },
  { id: 2, title: 'Style the app', description: 'Make it responsive and add priority colors', completed: false, createdAt: new Date(), priority: 'medium' },
  { id: 3, title: 'Build the carousel', description: 'Endless carousel for the task list', completed: false, createdAt: new Date(), priority: 'high' },
  { id: 4, title: 'Create the API', description: 'Express routes for tasks', completed: true, createdAt: new Date(), priority: 'high' },
]

let nextId = tasks.length + 1

const getAll = () => tasks

const create = ({ title, description, priority }) => {
  const task = {
    id: nextId++,
    title,
    description,
    completed: false,
    createdAt: new Date(),
    priority,
  }
  tasks.unshift(task)
  return task
}

const update = (id, { title, description, priority, completed }) => {
  const task = tasks.find((t) => t.id === id)
  if (!task) return null
  task.title = title
  task.description = description
  task.priority = priority
  if (completed !== undefined) task.completed = completed
  return task
}

const remove = (id) => {
  const index = tasks.findIndex((t) => t.id === id)
  if (index === -1) return false
  tasks.splice(index, 1)
  return true
}

const toggle = (id) => {
  const task = tasks.find((t) => t.id === id)
  if (!task) return null
  task.completed = !task.completed
  return task
}

module.exports = { getAll, create, update, remove, toggle }
