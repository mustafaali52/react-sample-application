// ============================================================
//  App.tsx — SOLUTION  (TypeScript)
//  Module 2 · To-Do List · Web Technologies
// ============================================================

import { useState } from 'react'
import AddTaskForm  from './components/AddTaskForm'
import TaskList     from './components/TaskList'
import FilterBar    from './components/FilterBar'
import StatsBar     from './components/StatsBar'
import type { Task, FilterValue } from './types'
import './App.css'

// ── Seed data ───────────────────────────────────────────────
// Typed as Task[] so TypeScript verifies every object matches
// the Task interface. Missing or extra fields are errors.
const INITIAL_TASKS: Task[] = [
  { id: 1, text: 'Read the React docs on useState',                completed: true  },
  { id: 2, text: 'Build the add-task form with controlled input',  completed: false },
  { id: 3, text: 'Wire up the complete-toggle handler',            completed: false },
  { id: 4, text: 'Implement delete with .filter()',                completed: false },
  { id: 5, text: 'Add filter buttons (all / active / done)',       completed: false },
]

export default function App() {
  // ── State ───────────────────────────────────────────────────
  // useState infers Task[] from INITIAL_TASKS automatically.
  // The FilterValue union type is explicit so TypeScript knows
  // only 'all' | 'active' | 'completed' are valid assignments.
  const [tasks,  setTasks]  = useState<Task[]>(INITIAL_TASKS)
  const [filter, setFilter] = useState<FilterValue>('all')

  // ── Derived values ──────────────────────────────────────────
  const visibleTasks = tasks.filter((task: Task) => {
    if (filter === 'active')    return !task.completed
    if (filter === 'completed') return  task.completed
    return true
  })

  const completedCount: number = tasks.filter((t: Task) => t.completed).length

  // ── Event handlers ──────────────────────────────────────────

  // `text` is typed as string — TypeScript enforces that callers
  // (AddTaskForm) pass a string, nothing else.
  function addTask(text: string): void {
    const newTask: Task = { id: Date.now(), text, completed: false }
    setTasks(prev => [...prev, newTask])
  }

  // `id` is typed as number, matching Task['id'].
  function toggleTask(id: number): void {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  function deleteTask(id: number): void {
    setTasks(prev => prev.filter(task => task.id !== id))
  }

  // ── Render ──────────────────────────────────────────────────
  return (
    <div className="app">
      <header className="app-header">
        <h1>My tasks</h1>
        <p className="app-sub">Module 2 · useState &amp; event handling</p>
      </header>

      <AddTaskForm onAdd={addTask} />

      <StatsBar total={tasks.length} completed={completedCount} />

      {/*
        setFilter is Dispatch<SetStateAction<FilterValue>>, but
        FilterBar expects (filter: FilterValue) => void.
        Both are assignable — React's setter accepts the value directly.
      */}
      <FilterBar activeFilter={filter} onFilterChange={setFilter} />

      <TaskList
        tasks={visibleTasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
      />
    </div>
  )
}
