// ============================================================
//  AddTaskForm.tsx — SOLUTION  (TypeScript)
// ============================================================
//  Props are typed via the imported interface.
//  The onChange handler receives React.ChangeEvent<HTMLInputElement>
//  so TypeScript knows e.target.value is a string.
// ============================================================

import { useState } from 'react'
import type { AddTaskFormProps } from '../types'

export default function AddTaskForm({ onAdd }: AddTaskFormProps) {
  const [inputValue, setInputValue] = useState<string>('')

  // React.FormEvent<HTMLFormElement> is the correct type for
  // a form's onSubmit event. e.preventDefault() is typed here.
  function handleSubmit(e: React.FormEvent<HTMLFormElement>): void {
    e.preventDefault()
    const trimmed = inputValue.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setInputValue('')
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Add a new task…"
        className="add-input"
        value={inputValue}
        // React.ChangeEvent<HTMLInputElement> gives us typed access
        // to e.target.value as string — no casting needed.
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setInputValue(e.target.value)
        }
      />
      <button type="submit" className="btn-add">
        + Add
      </button>
    </form>
  )
}
