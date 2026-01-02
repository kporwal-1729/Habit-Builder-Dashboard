Below is a **Cursor-optimized, end-to-end technical prompt** for your **Habit Builder Dashboard** project.
It’s concise, directive, and structured so an AI coding tool like **Cursor** can generate the **entire React project** cleanly and in a scalable way.

You can paste this **directly into Cursor**.

---

## Cursor Prompt — Habit Builder Dashboard (React)

Build a **Habit Builder Dashboard**, a **React-based web application** that allows users to **create, track, and maintain daily habits** using a **component-driven, scalable architecture**.

---

### Tech Stack & Constraints

* **React** (Functional Components)
* **JavaScript (ES6+)**
* **React Hooks**:

  * `useState`
  * `useEffect`
* **CSS Modules** for styling
* ❌ No external UI libraries (no MUI, Bootstrap, etc.)
* ❌ No state management libraries (Redux, Zustand, etc.)
* ❌ No backend (frontend-only)
* Responsive design

---

### Project Setup

* Assume a modern React setup (Vite or Create React App)
* Use **folder-based component organization**
* Follow best practices for scalability and readability

---

### Project Structure

```
habit-builder-dashboard/
├── src/
│   ├── components/
│   │   ├── HabitForm/
│   │   │   ├── HabitForm.jsx
│   │   │   └── HabitForm.module.css
│   │   ├── HabitList/
│   │   │   ├── HabitList.jsx
│   │   │   └── HabitList.module.css
│   │   ├── HabitItem/
│   │   │   ├── HabitItem.jsx
│   │   │   └── HabitItem.module.css
│   │   └── Dashboard/
│   │       ├── Dashboard.jsx
│   │       └── Dashboard.module.css
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
└── README.md
```

---

### Core Features

1. Create new daily habits
2. Display a list of habits
3. Mark habits as completed / not completed
4. Track habit status per day
5. Delete habits
6. Show empty state when no habits exist

---

### Habit Data Model

Each habit should be represented as:

```js
{
  id,
  title,
  completed,
  createdAt
}
```

---

### State Management

* Store all habit data in a **top-level parent component**
* Use **state lifting** to share data between components
* Pass data and handlers via **props**
* Use `useEffect` for:

  * Side effects (e.g., syncing state if needed)
  * Initialization logic

---

### Component Responsibilities

#### Dashboard (Parent)

* Holds main habit state
* Passes data and handlers to children
* Displays summary (total habits, completed habits)

#### HabitForm

* Controlled input for habit name
* Form validation (no empty submissions)
* Calls parent handler to add habit

#### HabitList

* Receives habit list via props
* Renders list of `HabitItem` components

#### HabitItem

* Displays habit name
* Toggle completion status
* Delete habit
* Visual feedback for completed habits

---

### Styling (CSS Modules)

* Use one CSS Module per component
* Encapsulated styles (no global leakage)
* Clean, minimal UI
* Clear visual hierarchy
* Responsive layout using Flexbox
* Visual distinction for completed vs incomplete habits

---

### UX & Accessibility

* Keyboard-accessible buttons
* Proper form labels
* Visible focus states
* Clear feedback on user actions
* Empty / no-habit states

---

### README.md

Include:

* Project description
* Features
* Tech stack
* Component architecture explanation
* State management approach
* How to run the project locally

---

### Output Expectations

Generate:

* Complete React project structure
* Clean, reusable functional components
* Proper usage of `useState` and `useEffect`
* Clear parent-child data flow
* Well-organized CSS Modules
* Readable, commented, production-quality code

---

**Goal:**
A **resume-ready React project** demonstrating:

* Component-driven development
* React Hooks mastery
* State lifting and prop-driven communication
* Scalable project structure
* Clean UI with CSS Modules

---

If you want next, I can:

* Compress this into a **short Cursor prompt**
* Add **Local Storage persistence**
* Add **daily streak logic**
* Refactor it to look **interview-perfect**
* Convert it to **TypeScript**

Just tell me 🚀
