import { useEffect, useState } from 'react'
import TaskForm from '../components/TaskForm'
import TaskFilter from '../components/TaskFilter'
import TaskList from '../components/TaskList'
import Modal from '../components/Modal'
import { getTasks, createTask, updateTask, deleteTask, toggleTask } from '../services/api'
import '../styles/layout.css'

const App = () => {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [message, setMessage] = useState(null)
  const [filter, setFilter] = useState('all')
  const [editingTask, setEditingTask] = useState(null)
  const [deletingTask, setDeletingTask] = useState(null)

  const loadTasks = async () => {
    setLoading(true)
    setLoadError('')
    try {
      const data = await getTasks()
      setTasks(data)
    } catch (err) {
      setLoadError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getTasks()
      .then((data) => setTasks(data))
      .catch((err) => setLoadError(err.message))
      .finally(() => setLoading(false))
  }, [])

  const showMessage = (text, type = 'success') => {
    setMessage({ text, type })
    setTimeout(() => setMessage(null), 3000)
  }

  const handleCreate = async (newTask) => {
    const created = await createTask(newTask)
    setTasks((prev) => [created, ...prev])
    showMessage('Task added')
  }

  const handleUpdate = async (changes) => {
    const updated = await updateTask(editingTask.id, { ...changes, completed: editingTask.completed })
    setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)))
    setEditingTask(null)
    showMessage('Task updated')
  }

  const handleToggle = async (task) => {
    try {
      const updated = await toggleTask(task.id)
      setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)))
    } catch (err) {
      showMessage(err.message, 'error')
    }
  }

  const handleDelete = async () => {
    try {
      await deleteTask(deletingTask.id)
      setTasks((prev) => prev.filter((t) => t.id !== deletingTask.id))
      showMessage('Task deleted')
    } catch (err) {
      showMessage(err.message, 'error')
    }
    setDeletingTask(null)
  }

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'completed') return task.completed
    if (filter === 'pending') return !task.completed
    return true
  })

  const completedCount = tasks.filter((t) => t.completed).length
  const counts = {
    all: tasks.length,
    pending: tasks.length - completedCount,
    completed: completedCount,
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Task Manager</h1>
      </header>

      {message && <div className={`notice notice-${message.type}`}>{message.text}</div>}

      <main className="app-main">
        <section className="panel">
          <h2>New task</h2>
          <TaskForm onSubmit={handleCreate} />
        </section>

        <section className="panel">
          <div className="panel-header">
            <h2>Tasks</h2>
            <TaskFilter filter={filter} counts={counts} onChange={setFilter} />
          </div>

          {loading && <p className="state">Loading tasks...</p>}

          {!loading && loadError && (
            <div className="state state-error">
              <p>{loadError}</p>
              <button className="btn btn-primary" onClick={loadTasks}>
                Try again
              </button>
            </div>
          )}

          {!loading && !loadError && (
            <TaskList
              key={filter}
              tasks={filteredTasks}
              paused={editingTask !== null || deletingTask !== null}
              onToggle={handleToggle}
              onEdit={setEditingTask}
              onDelete={setDeletingTask}
            />
          )}
        </section>
      </main>

      {editingTask && (
        <Modal title="Edit task" onClose={() => setEditingTask(null)}>
          <TaskForm task={editingTask} onSubmit={handleUpdate} onCancel={() => setEditingTask(null)} />
        </Modal>
      )}

      {deletingTask && (
        <Modal title="Delete task?" onClose={() => setDeletingTask(null)}>
          <p className="modal-text">Are you sure you want to delete "{deletingTask.title}"?</p>
          <div className="modal-actions">
            <button className="btn" onClick={() => setDeletingTask(null)}>
              Cancel
            </button>
            <button className="btn btn-danger" onClick={handleDelete}>
              Delete
            </button>
          </div>
        </Modal>
      )}
    </div>
  )
}

export default App
