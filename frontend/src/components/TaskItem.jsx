import '../styles/task.css'

const TaskItem = ({ task, onToggle, onEdit, onDelete }) => {
  return (
    <div className={`task priority-${task.priority} ${task.completed ? 'completed' : ''}`}>
      <div className="task-top">
        <span className={`badge badge-${task.priority}`}>{task.priority}</span>
        <span className="task-date">{new Date(task.createdAt).toLocaleDateString()}</span>
      </div>

      <h3 className="task-title">{task.title}</h3>
      {task.description && <p className="task-description">{task.description}</p>}

      <div className="task-footer">
        <label className="task-toggle">
          <input type="checkbox" checked={task.completed} onChange={() => onToggle(task)} />
          {task.completed ? 'Completed' : 'Mark as done'}
        </label>
        <div className="task-actions">
          <button className="btn btn-small" onClick={() => onEdit(task)}>
            Edit
          </button>
          <button className="btn btn-small btn-danger-outline" onClick={() => onDelete(task)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}

export default TaskItem
