'use client'

interface Task {
  id: string
  title: string
  description?: string | null
  status: string
  priority: string
  createdAt: string
}

const priorityColors: Record<string, string> = {
  LOW: '#22c55e',
  MEDIUM: '#f59e0b',
  HIGH: '#ef4444',
}

const statusColors: Record<string, { bg: string; text: string }> = {
  TODO: { bg: '#f1f5f9', text: '#475569' },
  IN_PROGRESS: { bg: '#dbeafe', text: '#2563eb' },
  DONE: { bg: '#dcfce7', text: '#16a34a' },
}

export default function TaskCard({ task, onDelete, onStatusChange }: {
  task: Task
  onDelete: (id: string) => void
  onStatusChange: (id: string, status: string) => void
}) {
  const statusStyle = statusColors[task.status] ?? statusColors.TODO

  const nextStatus = task.status === 'TODO' ? 'IN_PROGRESS' : task.status === 'IN_PROGRESS' ? 'DONE' : 'TODO'

  return (
    <div style={{ background: 'white', borderRadius: '0.75rem', padding: '1.25rem', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', border: '1px solid #f1f5f9', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
        <h3 style={{ fontWeight: 600, fontSize: '1rem', color: '#1e293b', lineHeight: 1.4, flex: 1 }}>{task.title}</h3>
        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: priorityColors[task.priority], flexShrink: 0, marginTop: '6px' }} title={`${task.priority} priority`} />
      </div>
      {task.description && (
        <p style={{ fontSize: '0.875rem', color: '#64748b', lineHeight: 1.5 }}>{task.description}</p>
      )}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.25rem' }}>
        <span style={{ fontSize: '0.75rem', fontWeight: 600, padding: '0.25rem 0.625rem', borderRadius: '9999px', background: statusStyle.bg, color: statusStyle.text }}>
          {task.status.replace('_', ' ')}
        </span>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button onClick={() => onStatusChange(task.id, nextStatus)} style={{ fontSize: '0.75rem', padding: '0.25rem 0.625rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem', cursor: 'pointer', background: 'white', color: '#475569', fontWeight: 500 }}>
            →
          </button>
          <button onClick={() => onDelete(task.id)} style={{ fontSize: '0.75rem', padding: '0.25rem 0.625rem', border: '1px solid #fecaca', borderRadius: '0.375rem', cursor: 'pointer', background: '#fef2f2', color: '#ef4444', fontWeight: 500 }}>
            ✕
          </button>
        </div>
      </div>
    </div>
  )
}
