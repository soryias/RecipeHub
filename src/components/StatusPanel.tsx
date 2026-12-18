import type { ReactNode } from 'react'
import { Button } from './Button'
interface Props { kind: 'loading' | 'error' | 'empty' | 'success'; title: string; message?: string; onRetry?: () => void; children?: ReactNode }
export function StatusPanel({ kind, title, message, onRetry, children }: Props) {
  return <section className={`status-panel status-panel--${kind}`} role={kind === 'error' ? 'alert' : 'status'}>
    {kind === 'loading' && <span className="spinner" aria-hidden="true" />}
    <h2>{title}</h2>{message && <p>{message}</p>}
    {onRetry && <Button variant="secondary" onClick={onRetry}>Try again</Button>}{children}
  </section>
}
