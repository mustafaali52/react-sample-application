// ============================================================
//  FilterBar.tsx — SOLUTION  (TypeScript)
// ============================================================
//  The FILTERS array is typed as a readonly tuple of objects
//  with a `value` that must be FilterValue. This means adding
//  a new filter with a typo in its value is a compile error.
// ============================================================

import type { FilterBarProps, FilterValue } from '../types'

// `as const` makes the array and its contents deeply readonly,
// which lets TypeScript narrow each `value` to its literal type.
const FILTERS: ReadonlyArray<{ label: string; value: FilterValue }> = [
  { label: 'All',       value: 'all'       },
  { label: 'Active',    value: 'active'    },
  { label: 'Completed', value: 'completed' },
]

export default function FilterBar({ activeFilter, onFilterChange }: FilterBarProps) {
  return (
    <div className="filter-bar">
      {FILTERS.map(({ label, value }) => (
        <button
          key={value}
          className={`filter-btn${value === activeFilter ? ' active' : ''}`}
          onClick={() => onFilterChange(value)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
