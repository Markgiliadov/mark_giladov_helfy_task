import { useState } from 'react'
import '../styles/form.css'

const TaskForm = ({ task, onSubmit, onCancel }) => {
  const [title, setTitle] = useState(task ? task.title : '')
  const [description, setDescription] = useState(task ? task.description : '')
  const [priority, setPriority] = useState(task ? task.priority : 'medium')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!title.trim()) {
      setError('Title is required')
      return
    }

    setSaving(true)
    setError('')
    try {
      await onSubmit({ title: title.trim(), description: description.trim(), priority })
      if (!task) {
        setTitle('')
        setDescription('')
        setPriority('medium')
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label className="field">
        Title
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={100}
          placeholder="What needs to be done?"
        />
      </label>

      <label className="field">
        Description
        <textarea
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          maxLength={500}
          placeholder="Optional details"
        />
      </label>

      <div className="form-row">
        <label className="field">
          Priority
          <select value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>

        <div className="form-actions">
          {onCancel && (
            <button type="button" className="btn" onClick={onCancel}>
              Cancel
            </button>
          )}
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving...' : task ? 'Save' : 'Add task'}
          </button>
        </div>
      </div>

      {error && <p className="form-error">{error}</p>}
    </form>
  )
}

export default TaskForm
