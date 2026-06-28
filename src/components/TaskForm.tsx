'use client'
import { useState } from 'react'

interface TaskFormProps {
  onCreated: () => void
}

export default function TaskForm({ onCreated }: TaskFormProps) {
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ title: '', description: '', status: 'TODO', priority: 'MEDIUM' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    const res = await fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    setLoading(false)
    if (!res.ok) {
      setError('Failed to create task')
      return
    }
    setForm({ title: '', description: '', status: 'TODO', priority: 'MEDIUM' })
    setOpen(false)
    onCreated()
  }

  const selectStyle = { padding: '0.625rem 0.875rem', border: '1.5px solid #e2e8f0', borderRadius: '0.5rem', fontSize: '0.875rem', background: 'white', color: '#374151' }

  if (!open) {
    return (
      <button onClick={() => setOpen(true)} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.25rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '0.5rem', fontWeight: 600, cursor: 'pointer', fontSize: '0.875rem' }}>
        + New Task
      </button>
    )
  }

  return (
    <div style={{ background: 'white', borderRadius: '0.75rem', padding: '1.5rem', boxShadow: '0 4px 16px rgba(0,0,0,0.1)', border: '1px solid #e2e8f0', maxWidth: '480px' }}>
      <h3 style={{ fontWeight: 700, marginBottom: '1rem', color: '#1e293b' }}>New Task</h3>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
        <input
          required value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
          placeholder="Task title" style={{ padding: '0.75rem', border: '1.5px solid #e2e8f0', borderRadius: '0.5rem', fontSize: '1rem' }}
        />
        <textarea
          value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
          placeholder="Description (optional)" rows={3}
          style={{ padding: '0.75rem', border: '1.5px solid #e2e8f0', borderRadius: '0.5rem', fontSize: '0.875rem', resize: 'vertical' }}
        />
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))} style={selectStyle}>
            <option value="TODO">Todo</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="DONE">Done</option>
          </select>
          <select value={form.priority} onChange={e => setForm(f => ({ ...f, priority: e.target.value }))} style={selectStyle}>
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
          </select>
        </div>
        {error && <p style={{ color: '#ef4444', fontSize: '0.875rem' }}>{error}</p>}
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button type="submit" disabled={loading} style={{ flex: 1, padding: '0.75rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '0.5rem', fontWeight: 600, cursor: 'pointer', opacity: loading ? 0.7 : 1 }}>
            {loading ? 'Creating...' : 'Create Task'}
          </button>
          <button type="button" onClick={() => setOpen(false)} style={{ padding: '0.75rem 1rem', background: '#f1f5f9', border: 'none', borderRadius: '0.5rem', cursor: 'pointer', fontWeight: 600, color: '#475569' }}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}
