const FILTERS = ['all', 'pending', 'completed']

const TaskFilter = ({ filter, counts, onChange }) => {
  return (
    <div className="filter">
      {FILTERS.map((name) => (
        <button
          key={name}
          className={filter === name ? 'filter-btn active' : 'filter-btn'}
          onClick={() => onChange(name)}
        >
          {name}
          <span className="filter-count">{counts[name]}</span>
        </button>
      ))}
    </div>
  )
}

export default TaskFilter
