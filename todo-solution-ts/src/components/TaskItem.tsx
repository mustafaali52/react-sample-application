// ============================================================
//  TaskItem.tsx — SOLUTION  (TypeScript)
// ============================================================
//  The Task interface guarantees task.id is a number, so
//  onToggle(task.id) and onDelete(task.id) are type-safe —
//  TypeScript will error if you accidentally pass a string.
// ============================================================

import type { TaskItemProps } from '../types'

export default function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  return (
    <li className={`task-item${task.completed ? ' completed' : ''}`}>
      <input
        type="checkbox"
        className="task-checkbox"
        checked={task.completed}
        // React.ChangeEvent<HTMLInputElement> is inferred automatically
        // when the handler is inline — no annotation needed here.
        onChange={() => onToggle(task.id)}
        aria-label={`Mark "${task.text}" as ${task.completed ? 'incomplete' : 'complete'}`}
      />

      <span className="task-text">{task.text}</span>

      <button
        className="btn-delete"
        onClick={() => onDelete(task.id)}
        aria-label={`Delete "${task.text}"`}
      >
        ✕
      </button>
    </li>
  )
}
