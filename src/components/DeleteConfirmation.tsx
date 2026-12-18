import { useEffect, useRef } from 'react'
import { Button } from './Button'
interface Props { title: string; busy: boolean; error: string; onConfirm: () => void; onCancel: () => void }
export function DeleteConfirmation({ title, busy, error, onConfirm, onCancel }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    dialog.current?.showModal()
    return () => dialog.current?.close()
  }, [])
  return <dialog ref={dialog} aria-labelledby="delete-title" aria-describedby="delete-description" onCancel={e => { e.preventDefault(); if (!busy) onCancel() }}>
    <h2 id="delete-title">Delete recipe?</h2>
    <p id="delete-description">“{title}” will be removed from your collection. This cannot be undone.</p>
    {error && <p className="error-banner" role="alert">{error}</p>}
    <div className="actions"><Button variant="secondary" onClick={onCancel} disabled={busy} autoFocus>Cancel</Button><Button variant="danger" disabled={busy} onClick={onConfirm}>{busy ? 'Deleting…' : 'Delete recipe'}</Button></div>
  </dialog>
}
