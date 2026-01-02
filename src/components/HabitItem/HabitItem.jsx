import { useState } from 'react'
import styles from './HabitItem.module.css'

/**
 * HabitItem Component
 * 
 * Displays individual habit with toggle and delete functionality.
 * Provides visual feedback for completed vs incomplete states.
 * 
 * @param {Object} props
 * @param {Object} props.habit - The habit object to display
 * @param {Function} props.onToggle - Callback to toggle completion
 * @param {Function} props.onDelete - Callback to delete the habit
 */
function HabitItem({ habit, onToggle, onDelete }) {
  const [isDeleting, setIsDeleting] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  const { id, title, completed, createdAt } = habit

  /**
   * Format the creation date for display
   */
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    })
  }

  /**
   * Handle delete with confirmation
   */
  const handleDeleteClick = () => {
    if (showConfirm) {
      setIsDeleting(true)
      // Small delay for animation before actual delete
      setTimeout(() => {
        onDelete()
      }, 200)
    } else {
      setShowConfirm(true)
      // Auto-hide confirm after 3 seconds
      setTimeout(() => setShowConfirm(false), 3000)
    }
  }

  /**
   * Cancel delete confirmation
   */
  const handleCancelDelete = () => {
    setShowConfirm(false)
  }

  return (
    <div 
      className={`
        ${styles.item} 
        ${completed ? styles.completed : ''} 
        ${isDeleting ? styles.deleting : ''}
      `}
      role="listitem"
    >
      {/* Toggle Button / Checkbox */}
      <button
        className={styles.toggleButton}
        onClick={onToggle}
        aria-label={completed ? `Mark "${title}" as incomplete` : `Mark "${title}" as complete`}
        aria-pressed={completed}
      >
        <span className={styles.checkbox}>
          {completed && (
            <svg 
              className={styles.checkIcon}
              width="14" 
              height="14" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="3"
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )}
        </span>
      </button>

      {/* Habit Content */}
      <div className={styles.content}>
        <span className={styles.title}>{title}</span>
        <span className={styles.date}>Created {formatDate(createdAt)}</span>
      </div>

      {/* Delete Button / Confirmation */}
      <div className={styles.actions}>
        {showConfirm ? (
          <div className={styles.confirmDelete}>
            <button
              className={styles.confirmButton}
              onClick={handleDeleteClick}
              aria-label="Confirm delete"
            >
              Delete
            </button>
            <button
              className={styles.cancelButton}
              onClick={handleCancelDelete}
              aria-label="Cancel delete"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            className={styles.deleteButton}
            onClick={handleDeleteClick}
            aria-label={`Delete "${title}"`}
          >
            <svg 
              width="18" 
              height="18" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2"
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              <line x1="10" y1="11" x2="10" y2="17" />
              <line x1="14" y1="11" x2="14" y2="17" />
            </svg>
          </button>
        )}
      </div>
    </div>
  )
}

export default HabitItem

