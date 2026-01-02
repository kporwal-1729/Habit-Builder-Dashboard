import { useState } from 'react'
import styles from './HabitForm.module.css'

/**
 * HabitForm Component
 * 
 * Controlled form for creating new habits with validation.
 * Uses local state for input management and calls parent
 * handler on successful submission.
 * 
 * @param {Object} props
 * @param {Function} props.onAddHabit - Callback to add a new habit
 */
function HabitForm({ onAddHabit }) {
  // Controlled input state
  const [habitTitle, setHabitTitle] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  /**
   * Handle form submission with validation
   * @param {Event} e - Form submit event
   */
  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Trim whitespace and validate
    const trimmedTitle = habitTitle.trim()
    
    if (!trimmedTitle) {
      setError('Please enter a habit name')
      return
    }
    
    if (trimmedTitle.length < 2) {
      setError('Habit name must be at least 2 characters')
      return
    }
    
    if (trimmedTitle.length > 100) {
      setError('Habit name must be less than 100 characters')
      return
    }
    
    // Visual feedback for submission
    setIsSubmitting(true)
    
    // Clear error and submit
    setError('')
    onAddHabit(trimmedTitle)
    setHabitTitle('')
    
    // Reset submitting state after animation
    setTimeout(() => setIsSubmitting(false), 200)
  }

  /**
   * Handle input change and clear errors
   * @param {Event} e - Input change event
   */
  const handleChange = (e) => {
    setHabitTitle(e.target.value)
    if (error) setError('')
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.inputGroup}>
        <label htmlFor="habit-input" className={styles.label}>
          What habit do you want to build?
        </label>
        <div className={styles.inputWrapper}>
          <input
            type="text"
            id="habit-input"
            className={`${styles.input} ${error ? styles.inputError : ''}`}
            value={habitTitle}
            onChange={handleChange}
            placeholder="e.g., Read for 30 minutes, Exercise, Meditate..."
            aria-describedby={error ? 'habit-error' : undefined}
            aria-invalid={error ? 'true' : 'false'}
            autoComplete="off"
            maxLength={100}
          />
          <button
            type="submit"
            className={`${styles.submitButton} ${isSubmitting ? styles.submitting : ''}`}
            disabled={isSubmitting}
            aria-label="Add habit"
          >
            <span className={styles.buttonIcon}>+</span>
            <span className={styles.buttonText}>Add</span>
          </button>
        </div>
        
        {/* Error Message */}
        {error && (
          <p id="habit-error" className={styles.error} role="alert">
            {error}
          </p>
        )}
      </div>
      
      {/* Character Count */}
      <div className={styles.charCount}>
        <span className={habitTitle.length > 80 ? styles.charWarning : ''}>
          {habitTitle.length}/100
        </span>
      </div>
    </form>
  )
}

export default HabitForm

