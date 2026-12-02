import { useEffect, useState } from 'react'
import TaskItem from './TaskItem'
import '../styles/carousel.css'

const getVisibleCount = () => {
  if (window.innerWidth >= 1024) return 3
  if (window.innerWidth >= 640) return 2
  return 1
}

const TaskList = ({ tasks, paused, onToggle, onEdit, onDelete }) => {
  const [start, setStart] = useState(0)
  const [shift, setShift] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [visibleCount, setVisibleCount] = useState(getVisibleCount())

  const total = tasks.length
  const visible = Math.min(visibleCount, total)

  useEffect(() => {
    const handleResize = () => setVisibleCount(getVisibleCount())
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    if (total < 2 || paused || isHovered) return
    const interval = setInterval(() => {
      if (!document.hidden) {
        setShift((current) => (current === 0 ? 1 : current))
      }
    }, 3000)
    return () => clearInterval(interval)
  }, [total, paused, isHovered])

  if (total === 0) {
    return <div className="carousel-empty">No tasks to show</div>
  }

  if (total === 1) {
    return (
      <div className="carousel-single">
        <TaskItem task={tasks[0]} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />
      </div>
    )
  }

  const first = start % total

  const next = () => {
    if (shift === 0) setShift(1)
  }

  const prev = () => {
    if (shift === 0) setShift(-1)
  }

  const handleTransitionEnd = (e) => {
    if (e.target !== e.currentTarget) return
    setStart((first + shift + total) % total)
    setShift(0)
  }

  const slots = []
  for (let i = -1; i <= visible; i++) {
    slots.push(tasks[(first + i + total) % total])
  }

  const slotWidth = 100 / visible

  return (
    <div
      className="carousel"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="carousel-viewport">
        <div
          className="carousel-track"
          style={{
            transform: `translateX(${-(1 + shift) * slotWidth}%)`,
            transition: shift === 0 ? 'none' : 'transform 0.5s ease',
          }}
          onTransitionEnd={handleTransitionEnd}
        >
          {slots.map((task, index) => (
            <div className="carousel-slot" key={index} style={{ flex: `0 0 ${slotWidth}%` }}>
              <TaskItem task={task} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />
            </div>
          ))}
        </div>
      </div>

      <div className="carousel-controls">
        <button className="carousel-btn" onClick={prev}>
          ‹
        </button>
        <span className="carousel-counter">
          {first + 1} / {total}
        </span>
        <button className="carousel-btn" onClick={next}>
          ›
        </button>
      </div>
    </div>
  )
}

export default TaskList
