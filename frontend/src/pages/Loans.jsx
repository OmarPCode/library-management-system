import { useState, useEffect } from 'react'
import { api } from '../api/client.js'

export default function Loans() {
  const [loans, setLoans] = useState([])
  const [users, setUsers] = useState([])
  const [availableBooks, setAvailableBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({ userId: '', bookId: '' })

  useEffect(() => { loadAll() }, [])

  async function loadAll() {
    try {
      setLoading(true)
      const [loansData, usersData, booksData] = await Promise.all([
        api.loans.getAll(),
        api.users.getAll(),
        api.books.getAvailable()
      ])
      setLoans(loansData)
      setUsers(usersData)
      setAvailableBooks(booksData)
    } finally {
      setLoading(false)
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      await api.loans.create(form)
      setForm({ userId: '', bookId: '' })
      loadAll()
    } catch (err) {
      alert(err.message)
    }
  }

  async function handleReturn(id) {
    try {
      await api.loans.return(id)
      loadAll()
    } catch (err) {
      alert(err.message)
    }
  }

  if (loading) return <p>Loading...</p>

  return (
    <div>
      <h1>Loans</h1>

      <form onSubmit={handleSubmit} style={{ margin: '1rem 0', display: 'flex', gap: '1rem', alignItems: 'flex-end', flexWrap: 'wrap' }}>
        <div>
          <label>User</label><br />
          <select value={form.userId} onChange={e => setForm({ ...form, userId: e.target.value })} required>
            <option value="">-- Select a user --</option>
            {users.map(u => (
              <option key={u.id} value={u.id}>{u.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label>Available book</label><br />
          <select value={form.bookId} onChange={e => setForm({ ...form, bookId: e.target.value })} required>
            <option value="">-- Select a book --</option>
            {availableBooks.map(b => (
              <option key={b.id} value={b.id}>{b.title} — {b.author}</option>
            ))}
          </select>
        </div>
        <button type="submit">Create loan</button>
      </form>

      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
        <thead>
          <tr style={{ background: '#f0f0f0' }}>
            <th style={{ padding: '0.5rem', textAlign: 'left' }}>User</th>
            <th style={{ padding: '0.5rem', textAlign: 'left' }}>Book</th>
            <th style={{ padding: '0.5rem', textAlign: 'left' }}>Date</th>
            <th style={{ padding: '0.5rem', textAlign: 'left' }}>Status</th>
            <th style={{ padding: '0.5rem', textAlign: 'left' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {loans.map(loan => (
            <tr key={loan.id} style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '0.5rem' }}>{loan.user_name}</td>
              <td style={{ padding: '0.5rem' }}>{loan.book_title}</td>
              <td style={{ padding: '0.5rem' }}>{new Date(loan.loan_date).toLocaleDateString('en-US')}</td>
              <td style={{ padding: '0.5rem' }}>{loan.status === 'active' ? 'Active' : 'Returned'}</td>
              <td style={{ padding: '0.5rem' }}>
                {loan.status === 'active' && (
                  <button onClick={() => handleReturn(loan.id)}>Return</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
