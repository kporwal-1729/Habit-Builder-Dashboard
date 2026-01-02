import HabitItem from '../HabitItem/HabitItem'
import styles from './HabitList.module.css'

/**
 * HabitList Component
 * 
 * Renders the list of habit items or an empty state message.
 * Acts as a container that maps over habits and renders
 * individual HabitItem components.
 * 
 * @param {Object} props
 * @param {Array} props.habits - Array of habit objects
 * @param {Function} props.onToggleHabit - Callback to toggle habit completion
 * @param {Function} props.onDeleteHabit - Callback to delete a habit
 */
function HabitList({ habits, onToggleHabit, onDeleteHabit }) {
  // Empty state when no habits exist
  if (habits.length === 0) {
    return (
      <div className={styles.emptyState}>
        <div className={styles.emptyIcon}>
          <svg 
            width="64" 
            height="64" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="1.5"
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
          </svg>
        </div>
        <h3 className={styles.emptyTitle}>No habits yet</h3>
        <p className={styles.emptyText}>
          Start building better habits by adding your first one above!
        </p>
        <div className={styles.emptyHint}>
          <span className={styles.hintIcon}>💡</span>
          <span>Tip: Start small with just one or two habits</span>
        </div>
      </div>
    )
  }

  // Sort habits: incomplete first, then by creation date (newest first)
  const sortedHabits = [...habits].sort((a, b) => {
    if (a.completed !== b.completed) {
      return a.completed ? 1 : -1
    }
    return new Date(b.createdAt) - new Date(a.createdAt)
  })

  return (
    <ul className={styles.list} role="list" aria-label="Habit list">
      {sortedHabits.map((habit, index) => (
        <li 
          key={habit.id} 
          className={styles.listItem}
          style={{ animationDelay: `${index * 50}ms` }}
        >
          <HabitItem
            habit={habit}
            onToggle={() => onToggleHabit(habit.id)}
            onDelete={() => onDeleteHabit(habit.id)}
          />
        </li>
      ))}
    </ul>
  )
}

export default HabitList

