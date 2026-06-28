import Link from 'next/link'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'

export default async function Home() {
  const session = await getServerSession(authOptions)
  if (session) redirect('/dashboard')

  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <div style={{ textAlign: 'center', color: 'white', maxWidth: '600px' }}>
        <h1 style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: '1rem', letterSpacing: '-1px' }}>
          TaskFlow
        </h1>
        <p style={{ fontSize: '1.25rem', opacity: 0.9, marginBottom: '2.5rem', lineHeight: 1.6 }}>
          A clean, fast task management app. Organize your work, track progress, and get things done.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/register" style={{ padding: '0.875rem 2rem', background: 'white', color: '#667eea', borderRadius: '0.5rem', fontWeight: 700, fontSize: '1rem', transition: 'transform 0.15s', boxShadow: '0 4px 14px rgba(0,0,0,0.15)' }}>
            Get Started Free
          </Link>
          <Link href="/login" style={{ padding: '0.875rem 2rem', background: 'rgba(255,255,255,0.15)', color: 'white', borderRadius: '0.5rem', fontWeight: 600, fontSize: '1rem', border: '2px solid rgba(255,255,255,0.4)' }}>
            Sign In
          </Link>
        </div>
        <div style={{ marginTop: '4rem', display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          {['Todo', 'In Progress', 'Done'].map(status => (
            <div key={status} style={{ background: 'rgba(255,255,255,0.15)', padding: '1rem 1.5rem', borderRadius: '0.75rem', backdropFilter: 'blur(10px)' }}>
              <div style={{ fontWeight: 700, fontSize: '0.875rem', opacity: 0.8 }}>{status}</div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
