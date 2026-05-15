// ============================================================
//  StatsBar.tsx — SOLUTION  (TypeScript)
// ============================================================
//  Both props are typed as number. TypeScript will error at
//  the call site if you accidentally pass a string or undefined.
// ============================================================

import type { StatsBarProps } from '../types'

export default function StatsBar({ total, completed }: StatsBarProps) {
  const remaining: number = total - completed

  return (
    <div className="stats-bar">
      <div className="stat-card">
        <span className="stat-value">{total}</span>
        <span className="stat-label">Total</span>
      </div>

      <div className="stat-card">
        <span className="stat-value">{completed}</span>
        <span className="stat-label">Completed</span>
      </div>

      <div className="stat-card">
        <span className="stat-value">{remaining}</span>
        <span className="stat-label">Remaining</span>
      </div>
    </div>
  )
}
