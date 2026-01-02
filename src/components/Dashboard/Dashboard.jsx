import { useState, useEffect } from 'react'
import HabitForm from '../HabitForm/HabitForm'
import HabitList from '../HabitList/HabitList'
import styles from './Dashboard.module.css'

/**
 * Dashboard Component (Parent)
 * 
 * Main container that holds all habit state and orchestrates
 * data flow between child components. Displays summary statistics
 * and manages CRUD operations for habits.
 */
function Dashboard() {
  // Main habit state - single source of truth
  const [habits, setHabits] = useState([])
  
  // Load habits from localStorage on initial mount
  useEffect(() => {
    const savedHabits = localStorage.getItem('habits')
    if (savedHabits) {
      try {
        const parsed = JSON.parse(savedHabits)
        setHabits(parsed)
      } catch (error) {
        console.error('Error loading habits from localStorage:', error)
      }
    }
  }, [])
  
  // Persist habits to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('habits', JSON.stringify(habits))
  }, [habits])
  
  /**
   * Add a new habit to the list
   * @param {string} title - The habit title
   */
  const handleAddHabit = (title) => {
    const newHabit = {
      id: crypto.randomUUID(),
      title: title.trim(),
      completed: false,
      createdAt: new Date().toISOString()
    }
    setHabits(prevHabits => [...prevHabits, newHabit])
  }
  
  /**
   * Toggle the completion status of a habit
   * @param {string} id - The habit ID to toggle
   */
  const handleToggleHabit = (id) => {
    setHabits(prevHabits => 
      prevHabits.map(habit => 
        habit.id === id 
          ? { ...habit, completed: !habit.completed }
          : habit
      )
    )
  }
  
  /**
   * Delete a habit from the list
   * @param {string} id - The habit ID to delete
   */
  const handleDeleteHabit = (id) => {
    setHabits(prevHabits => prevHabits.filter(habit => habit.id !== id))
  }
  
  // Calculate summary statistics
  const totalHabits = habits.length
  const completedHabits = habits.filter(h => h.completed).length
  const completionRate = totalHabits > 0 
    ? Math.round((completedHabits / totalHabits) * 100) 
    : 0
  
  // Get current date for display
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  return (
    <div className={styles.dashboard}>
      {/* Header Section */}
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <h1 className={styles.title}>Habit Builder</h1>
          <p className={styles.date}>{today}</p>
        </div>
        <p className={styles.subtitle}>
          Build better habits, one day at a time
        </p>
      </header>

      {/* Stats Cards */}
      <section className={styles.statsSection} aria-label="Habit Statistics">
        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <span className={styles.statNumber}>{totalHabits}</span>
            <span className={styles.statLabel}>Total Habits</span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statNumber}>{completedHabits}</span>
            <span className={styles.statLabel}>Completed</span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statNumber}>{completionRate}%</span>
            <span className={styles.statLabel}>Progress</span>
          </div>
        </div>
        
        {/* Progress Bar */}
        {totalHabits > 0 && (
          <div className={styles.progressContainer}>
            <div className={styles.progressBar}>
              <div 
                className={styles.progressFill}
                style={{ width: `${completionRate}%` }}
                role="progressbar"
                aria-valuenow={completionRate}
                aria-valuemin={0}
                aria-valuemax={100}
              />
            </div>
            <span className={styles.progressText}>
              {completedHabits} of {totalHabits} habits completed today
            </span>
          </div>
        )}
      </section>

      {/* Main Content */}
      <main className={styles.main}>
        {/* Habit Form */}
        <section className={styles.formSection}>
          <h2 className={styles.sectionTitle}>Add New Habit</h2>
          <HabitForm onAddHabit={handleAddHabit} />
        </section>

        {/* Habit List */}
        <section className={styles.listSection}>
          <h2 className={styles.sectionTitle}>
            Your Habits
            {totalHabits > 0 && (
              <span className={styles.habitCount}>({totalHabits})</span>
            )}
          </h2>
          <HabitList 
            habits={habits}
            onToggleHabit={handleToggleHabit}
            onDeleteHabit={handleDeleteHabit}
          />
        </section>
      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>Stay consistent. Small steps lead to big changes.</p>
      </footer>
    </div>
  )
}

export default Dashboard

