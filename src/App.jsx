import { useEffect, useMemo, useState } from 'react'

const STATUSES = ['Pending', 'Reviewed', 'Approved', 'Needs Revision']
const seed = [
  { id: 'seed-1', title: 'React Component Basics', subject: 'Frontend', description: 'Built reusable card, button and navbar components with props and state.', student: 'Demo Student', status: 'Pending', feedback: '', createdAt: '2026-12-18' },
  { id: 'seed-2', title: 'Responsive Landing Page', subject: 'CSS / Tailwind', description: 'A mobile-first landing page that works from 360px to desktop.', student: 'Demo Student', status: 'Approved', feedback: 'Clean layout and good spacing. Well done!', createdAt: '2026-12-17' },
  { id: 'seed-3', title: 'Form Validation Practice', subject: 'JavaScript', description: 'Login and signup forms with inline error messages.', student: 'Ayesha Rahman', status: 'Needs Revision', feedback: 'Please add email format validation and empty-field messages.', createdAt: '2026-12-16' },
  { id: 'seed-4', title: 'API Data Fetching', subject: 'React', description: 'Fetched a list from a public API with loading and error states.', student: 'Tanvir Hasan', status: 'Reviewed', feedback: 'Good loading state. Consider adding a retry button.', createdAt: '2026-12-15' },
]
const load = (k, fb) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb } catch { return fb } }
const badge = s => ({ Pending: 'bg-amber-100 text-amber-800', Reviewed: 'bg-blue-100 text-blue-800', Approved: 'bg-emerald-100 text-emerald-800', 'Needs Revision': 'bg-rose-100 text-rose-800' }[s])

export default function App() {
  const [user, setUser] = useState(() => load('ard-session', null))
  const [items, setItems] = useState(() => load('ard-assignments', seed))
  const [name, setName] = useState(''); const [role, setRole] = useState('Student'); const [loginErr, setLoginErr] = useState('')
  const [form, setForm] = useState({ title: '', subject: '', description: '' }); const [formErr, setFormErr] = useState('')
  const [filter, setFilter] = useState('All'); const [search, setSearch] = useState(''); const [selected, setSelected] = useState(null)
  const [feedback, setFeedback] = useState(''); const [status, setStatus] = useState('Reviewed'); const [toast, setToast] = useState('')

  useEffect(() => { localStorage.setItem('ard-assignments', JSON.stringify(items)) }, [items])
  useEffect(() => { user ? localStorage.setItem('ard-session', JSON.stringify(user)) : localStorage.removeItem('ard-session') }, [user])
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(''), 3000); return () => clearTimeout(t) }, [toast])

  const visible = useMemo(() => items.filter(i =>
    (user?.role === 'Admin' || i.student === user?.name) &&
    (filter === 'All' || i.status === filter) &&
    (i.title + i.subject + i.student).toLowerCase().includes(search.toLowerCase())
  ), [items, user, filter, search])
  const counts = useMemo(() => Object.fromEntries(STATUSES.map(s => [s, items.filter(i => (user?.role === 'Admin' || i.student === user?.name) && i.status === s).length])), [items, user])

  const login = e => { e.preventDefault(); if (name.trim().length < 2) return setLoginErr('Please enter your name (at least 2 characters).'); setUser({ name: name.trim(), role }); setLoginErr('') }
  const submit = e => {
    e.preventDefault()
    if (form.title.trim().length < 3) return setFormErr('Title must be at least 3 characters.')
    if (!form.subject.trim()) return setFormErr('Subject is required.')
    if (form.description.trim().length < 10) return setFormErr('Description must be at least 10 characters.')
    setItems([{ id: Date.now().toString(), ...form, student: user.name, status: 'Pending', feedback: '', createdAt: new Date().toISOString().slice(0, 10) }, ...items])
    setForm({ title: '', subject: '', description: '' }); setFormErr(''); setToast('Assignment submitted successfully.')
  }
  const open = i => { setSelected(i); setFeedback(i.feedback || ''); setStatus(i.status === 'Pending' ? 'Reviewed' : i.status) }
  const saveReview = () => {
    setItems(items.map(i => i.id === selected.id ? { ...i, feedback: feedback.trim(), status } : i))
    setSelected({ ...selected, feedback: feedback.trim(), status }); setToast('Review saved.')
  }

  if (!user) return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <form onSubmit={login} className="w-full max-w-md bg-white rounded-3xl shadow-xl p-6 sm:p-8">
        <div className="text-4xl mb-3">🎓</div>
        <h1 className="text-2xl font-bold text-slate-900">Assignment &amp; Review Dashboard</h1>
        <p className="text-slate-500 text-sm mt-1 mb-6">Sign in with your name and choose your role. This is a demo login — no password needed.</p>
        <label className="block text-sm font-medium mb-1">Your name</label>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Demo Student" className="w-full border rounded-xl px-4 py-3 mb-4 outline-none focus:ring-2 focus:ring-indigo-500" />
        <label className="block text-sm font-medium mb-2">I am a</label>
        <div className="grid grid-cols-2 gap-3 mb-4">
          {['Student', 'Admin'].map(r => <button type="button" key={r} onClick={() => setRole(r)} className={`py-3 rounded-xl border font-semibold ${role === r ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-700'}`}>{r === 'Student' ? '🧑‍🎓 Student' : '🧑‍🏫 Admin'}</button>)}
        </div>
        {loginErr && <p className="text-rose-600 text-sm mb-3">{loginErr}</p>}
        <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl">Enter Dashboard</button>
        <p className="text-xs text-slate-400 mt-4">Tip: use the name “Demo Student” as a Student to see sample assignments, or sign in as Admin to review everything.</p>
      </form>
    </main>
  )

  return (
    <div className="min-h-screen">
      <header className="bg-indigo-700 text-white">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-wrap items-center gap-3 justify-between">
          <div><h1 className="font-bold text-lg sm:text-xl">🎓 Assignment &amp; Review Dashboard</h1><p className="text-indigo-200 text-xs sm:text-sm">{user.role} dashboard</p></div>
          <div className="flex items-center gap-3"><span className="text-sm bg-white/15 px-3 py-1.5 rounded-full">{user.name} · {user.role}</span>
          <button onClick={() => { setUser(null); setSelected(null) }} className="bg-white text-indigo-700 font-semibold px-4 py-1.5 rounded-full text-sm">Logout</button></div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6">
        {toast && <div className="mb-4 bg-emerald-100 text-emerald-800 px-4 py-3 rounded-xl text-sm font-medium">✅ {toast}</div>}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          {STATUSES.map(s => <button key={s} onClick={() => setFilter(filter === s ? 'All' : s)} className={`bg-white rounded-2xl p-4 text-left shadow-sm border-2 ${filter === s ? 'border-indigo-500' : 'border-transparent'}`}><p className="text-2xl font-bold">{counts[s]}</p><p className="text-sm text-slate-500">{s}</p></button>)}
        </section>

        <div className="grid lg:grid-cols-5 gap-6 items-start">
          <section className="lg:col-span-3 bg-white rounded-3xl shadow-sm p-4 sm:p-6">
            <div className="flex flex-wrap gap-3 justify-between items-center mb-4">
              <h2 className="font-bold text-lg">{user.role === 'Admin' ? 'All Assignments' : 'My Assignments'}</h2>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search…" className="border rounded-xl px-3 py-2 text-sm w-full sm:w-48 outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            {visible.length === 0 ? <div className="text-center py-12 text-slate-400"><div className="text-4xl mb-2">📭</div><p>No assignments found.</p><p className="text-sm">{user.role === 'Student' ? 'Submit your first assignment using the form.' : 'Try a different search or filter.'}</p></div> :
              <ul className="space-y-3">{visible.map(i => (
                <li key={i.id}><button onClick={() => open(i)} className={`w-full text-left border rounded-2xl p-4 hover:border-indigo-400 ${selected?.id === i.id ? 'border-indigo-500 bg-indigo-50' : ''}`}>
                  <div className="flex justify-between gap-2 flex-wrap"><span className="font-semibold">{i.title}</span><span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${badge(i.status)}`}>{i.status}</span></div>
                  <p className="text-sm text-slate-500 mt-1">{i.subject} · {i.student} · {i.createdAt}</p>
                  <p className="text-sm text-slate-600 mt-1 line-clamp-2">{i.description}</p>
                  {i.feedback && <p className="text-sm mt-2 bg-slate-50 border rounded-xl px-3 py-2">💬 <b>Feedback:</b> {i.feedback}</p>}
                </button></li>))}
              </ul>}
          </section>

          <aside className="lg:col-span-2 space-y-6">
            {user.role === 'Student' && (
              <form onSubmit={submit} className="bg-white rounded-3xl shadow-sm p-4 sm:p-6">
                <h2 className="font-bold text-lg mb-4">➕ Submit Assignment</h2>
                <label className="block text-sm font-medium mb-1">Title</label>
                <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="Assignment title" className="w-full border rounded-xl px-3 py-2.5 mb-3 outline-none focus:ring-2 focus:ring-indigo-500" />
                <label className="block text-sm font-medium mb-1">Subject</label>
                <input value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} placeholder="e.g. React" className="w-full border rounded-xl px-3 py-2.5 mb-3 outline-none focus:ring-2 focus:ring-indigo-500" />
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea rows="4" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="What did you build?" className="w-full border rounded-xl px-3 py-2.5 mb-3 outline-none focus:ring-2 focus:ring-indigo-500" />
                {formErr && <p className="text-rose-600 text-sm mb-3">{formErr}</p>}
                <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl">Submit Assignment</button>
              </form>
            )}
            {selected ? (
              <section className="bg-white rounded-3xl shadow-sm p-4 sm:p-6">
                <h2 className="font-bold text-lg">{selected.title}</h2>
                <p className="text-sm text-slate-500 mt-1">{selected.subject} · by {selected.student} · {selected.createdAt}</p>
                <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full mt-3 ${badge(selected.status)}`}>{selected.status}</span>
                <p className="text-sm text-slate-700 mt-3">{selected.description}</p>
                {user.role === 'Admin' ? <>
                  <label className="block text-sm font-medium mt-5 mb-1">Feedback</label>
                  <textarea rows="4" value={feedback} onChange={e => setFeedback(e.target.value)} placeholder="Write feedback for the student…" className="w-full border rounded-xl px-3 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500" />
                  <label className="block text-sm font-medium mt-4 mb-1">Status</label>
                  <select value={status} onChange={e => setStatus(e.target.value)} className="w-full border rounded-xl px-3 py-2.5 bg-white">{STATUSES.map(s => <option key={s}>{s}</option>)}</select>
                  <button onClick={saveReview} className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl">Save Review</button>
                </> : <><div className="mt-5 bg-slate-50 border rounded-2xl p-4"><p className="text-sm font-semibold mb-1">Admin feedback</p><p className="text-sm text-slate-600">{selected.feedback || 'No feedback yet — your assignment is waiting for review.'}</p></div>
                {(selected.status === 'Needs Revision' || selected.status === 'Pending') && <button onClick={() => { setForm({ title: selected.title, subject: selected.subject, description: selected.description }); setItems(items.filter(i => i.id !== selected.id)); setSelected(null); setToast('Loaded into the form — edit and resubmit.') }} className="w-full mt-4 bg-white border-2 border-indigo-600 text-indigo-700 font-semibold py-2.5 rounded-xl">✏️ Edit &amp; Resubmit</button>}</>}
              </section>
            ) : <section className="bg-white rounded-3xl shadow-sm p-6 text-center text-slate-400"><div className="text-3xl mb-2">👈</div><p className="text-sm">Select an assignment to see details{user.role === 'Admin' ? ' and review it' : ''}.</p></section>}
          </aside>
        </div>
        <footer className="text-center text-xs text-slate-400 py-8">Built with React + Tailwind CSS · Data is saved in your browser (localStorage)</footer>
      </main>
    </div>
  )
}
