// ============================================================
//  TaskList.jsx — SOLUTION  (TypeScript)
// ============================================================
//  FC (FunctionComponent) is NOT used here — plain function
//  declarations with typed props are the modern recommended
//  pattern (avoids the implicit children controversy).
// ============================================================

import TaskItem from './TaskItem'
import type { TaskListProps } from '../types'

export default function TaskList({ tasks, onToggle, onDelete }: TaskListProps) {
  if (tasks.length === 0) {
    return <p className="empty-state">No tasks here — add one above!</p>
  }

  return (
    <ul className="task-list">
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}
