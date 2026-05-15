// ============================================================
//  types.ts — Shared TypeScript types
//  Web Technologies · React Course · Module 2
// ============================================================
//
//  Centralising types here means every component imports from
//  one place. If the shape of a Task changes, you update it
//  once and TypeScript flags every affected component.
// ============================================================

// ── Domain types ───────────────────────────────────────────

/** A single to-do item. */
export interface Task {
  id:        number
  text:      string
  completed: boolean
}

// ── Filter ─────────────────────────────────────────────────

/**
 * Union type for the three possible filter values.
 * Using a union instead of `string` means TypeScript will
 * catch typos like 'complet' at compile time.
 */
export type FilterValue = 'all' | 'active' | 'completed'

// ── Component prop types ───────────────────────────────────

export interface AddTaskFormProps {
  onAdd: (text: string) => void
}

export interface TaskListProps {
  tasks:    Task[]
  onToggle: (id: number) => void
  onDelete: (id: number) => void
}

export interface TaskItemProps {
  task:     Task
  onToggle: (id: number) => void
  onDelete: (id: number) => void
}

export interface FilterBarProps {
  activeFilter:   FilterValue
  onFilterChange: (filter: FilterValue) => void
}

export interface StatsBarProps {
  total:     number
  completed: number
}
