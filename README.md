# Habit Builder Dashboard

A modern, responsive React application for creating, tracking, and maintaining daily habits. Built with a component-driven architecture and featuring a beautiful, warm aesthetic design.

![React](https://img.shields.io/badge/React-18.2-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?logo=vite)
![CSS Modules](https://img.shields.io/badge/CSS-Modules-1572B6?logo=css3)

## Features

- **Create Habits** - Add new daily habits with form validation
- **Track Progress** - Mark habits as completed or incomplete
- **Visual Feedback** - Clear distinction between completed and pending habits
- **Progress Statistics** - View total habits, completed count, and completion percentage
- **Delete Habits** - Remove habits with confirmation to prevent accidental deletion
- **Persistent Storage** - Habits are saved to localStorage and persist across sessions
- **Responsive Design** - Works beautifully on desktop, tablet, and mobile
- **Accessible** - Keyboard navigation, ARIA labels, and focus states
- **Empty State** - Helpful guidance when no habits exist

## Tech Stack

- **React 18** - Functional components with hooks
- **JavaScript (ES6+)** - Modern JavaScript features
- **CSS Modules** - Scoped, maintainable styling
- **Vite** - Fast development and build tool
- **localStorage** - Client-side data persistence

### Constraints Met

- ✅ No external UI libraries (no MUI, Bootstrap, etc.)
- ✅ No state management libraries (Redux, Zustand, etc.)
- ✅ No backend required (frontend-only)
- ✅ Responsive design using Flexbox

## Project Structure

```
habit-builder-dashboard/
├── src/
│   ├── components/
│   │   ├── HabitForm/
│   │   │   ├── HabitForm.jsx      # Form for adding new habits
│   │   │   └── HabitForm.module.css
│   │   ├── HabitList/
│   │   │   ├── HabitList.jsx      # Container for habit items
│   │   │   └── HabitList.module.css
│   │   ├── HabitItem/
│   │   │   ├── HabitItem.jsx      # Individual habit display
│   │   │   └── HabitItem.module.css
│   │   └── Dashboard/
│   │       ├── Dashboard.jsx       # Main parent component
│   │       └── Dashboard.module.css
│   ├── App.jsx                     # Root component
│   ├── main.jsx                    # Entry point
│   └── index.css                   # Global styles & CSS variables
├── public/
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Component Architecture

### Dashboard (Parent Component)

The central hub that manages all habit state and coordinates data flow:

- Holds the `habits` array as single source of truth
- Implements CRUD operations (add, toggle, delete)
- Calculates and displays summary statistics
- Uses `useEffect` for localStorage synchronization
- Passes data and handlers down to children via props

### HabitForm

Controlled form component for creating new habits:

- Local state for input value and validation
- Validates against empty submissions and character limits
- Calls parent's `onAddHabit` handler on valid submission
- Provides visual feedback during submission

### HabitList

Container component that renders the habit collection:

- Receives habits array via props
- Sorts habits (incomplete first, then by date)
- Renders `HabitItem` components with staggered animations
- Displays empty state when no habits exist

### HabitItem

Individual habit display with interaction:

- Toggle completion status with visual checkbox
- Delete with confirmation dialog
- Shows creation date
- Distinct styling for completed vs incomplete

## State Management Approach

This project demonstrates React's built-in state management capabilities:

1. **State Lifting** - All habit data lives in the Dashboard component
2. **Props Down** - Data flows from parent to children via props
3. **Callbacks Up** - Children notify parent of changes via callback props
4. **Local State** - Components manage their own UI state (form input, delete confirmation)

```
Dashboard (habits state)
    │
    ├── HabitForm (onAddHabit callback)
    │
    └── HabitList (habits, onToggle, onDelete)
            │
            └── HabitItem (habit, onToggle, onDelete)
```

## Habit Data Model

```javascript
{
  id: string,        // Unique identifier (UUID)
  title: string,     // Habit name/description
  completed: boolean, // Completion status for today
  createdAt: string  // ISO timestamp of creation
}
```

## Getting Started

### Prerequisites

- Node.js 16+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd habit-builder-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Design Highlights

- **Color Palette**: Warm earth tones with amber accents
- **Typography**: Playfair Display for headings, Outfit for body text
- **Animations**: Smooth transitions and micro-interactions
- **Visual Hierarchy**: Clear distinction between sections
- **Dark Theme**: Easy on the eyes for extended use

## Accessibility Features

- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Visible focus indicators
- Color contrast compliance
- Screen reader friendly

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use this project for learning or as a portfolio piece.

---

Built with ❤️ as a demonstration of React fundamentals and modern frontend practices.

