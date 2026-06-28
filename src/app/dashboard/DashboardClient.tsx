'use client'
import { useEffect, useState, useCallback } from 'react'
import Navbar from '@/components/Navbar'
import TaskCard from '@/components/TaskCard'
import TaskForm from '@/components/TaskForm'

interface Task {
  id: string
  title: string
  description?: string | null
  status: string
  priority: string
  createdAt: string
}

const STATUSES = ['TODO', 'IN_PROGRESS', 'DONE']
const STATUS_LABELS: Record<string, string> = { TODO: 'To Do', IN_PROGRESS: 'In Progress', DONE: 'Done' }

export default function DashboardClient() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)

  const fetchTasks = useCallback(async () => {
    const res = await fetch('/api/tasks')
    if (res.ok) setTasks(await res.json())
    setLoading(false)
  }, [])

  useEffect(() => { fetchTasks() }, [fetchTasks])

  async function handleDelete(id: string) {
    await fetch(`/api/tasks/${id}`, { method: 'DELETE' })
    setTasks(ts => ts.filter(t => t.id !== id))
  }

  async function handleStatusChange(id: string, status: string) {
    const res = await fetch(`/api/tasks/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    })
    if (res.ok) {
      const updated = await res.json()
      setTasks(ts => ts.map(t => t.id === id ? updated : t))
    }
  }

  const byStatus = (status: string) => tasks.filter(t => t.status === status)

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc' }}>
      <Navbar />
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#1e293b' }}>My Tasks</h1>
            <p style={{ color: '#64748b', marginTop: '0.25rem' }}>{tasks.length} tasks total</p>
          </div>
          <TaskForm onCreated={fetchTasks} />
        </div>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: '#94a3b8' }}>Loading tasks...</div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {STATUSES.map(status => (
              <div key={status}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                  <h2 style={{ fontWeight: 700, fontSize: '0.875rem', color: '#475569', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    {STATUS_LABELS[status]}
                  </h2>
                  <span style={{ background: '#e2e8f0', color: '#475569', borderRadius: '9999px', padding: '0.125rem 0.625rem', fontSize: '0.75rem', fontWeight: 600 }}>
                    {byStatus(status).length}
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {byStatus(status).length === 0 ? (
                    <div style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8', fontSize: '0.875rem', background: 'white', borderRadius: '0.75rem', border: '1.5px dashed #e2e8f0' }}>
                      No tasks here
                    </div>
                  ) : (
                    byStatus(status).map(task => (
                      <TaskCard key={task.id} task={task} onDelete={handleDelete} onStatusChange={handleStatusChange} />
                    ))
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
