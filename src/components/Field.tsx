import type { ReactNode } from 'react'
interface Props { id: string; label: string; error?: string; hint?: string; children: ReactNode }
export function Field({ id, label, error, hint, children }: Props) {
  return <div className="field">
    <label htmlFor={id}>{label}</label>
    {hint && <small id={`${id}-hint`}>{hint}</small>}
    {children}
    {error && <span className="field-error" id={`${id}-error`}>{error}</span>}
  </div>
}
