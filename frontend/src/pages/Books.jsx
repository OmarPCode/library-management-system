import { useState, useEffect } from 'react'
import { api } from '../api/client.js'

export default function Books() {
  const [books, setBooks] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [form, setForm] = useState({ title: '', author: '', isbn: '', year: '', categoryId: '' })
  const [showForm, setShowForm] = useState(false)

  useEffect(() => { loadBooks(); loadCategories() }, [])

  async function loadBooks() {
    try {
      setLoading(true)
      const data = await api.books.getAll()
      setBooks(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function loadCategories() {
    try {
      const data = await api.categories.getAll()
      setCategories(data)
    } catch (err) {}
  }

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      await api.books.create(form)
      setForm({ title: '', author: '', isbn: '', year: '', categoryId: '' })
      setShowForm(false)
      loadBooks()
    } catch (err) {
      alert(err.message)
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this book?')) return
    try {
      await api.books.delete(id)
      loadBooks()
    } catch (err) {
      alert(err.message)
    }
  }

  if (loading) return <p>Loading...</p>
  if (error) return <p style={{ color: 'red' }}>Error: {error}</p>

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Books</h1>
        <button onClick={() => setShowForm(!showForm)}>+ Add book</button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} style={{ margin: '1rem 0', display: 'flex', flexDirection: 'column', gap: '0.5rem', maxWidth: '400px' }}>
          <input placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
          <input placeholder="Author" value={form.author} onChange={e => setForm({ ...form, author: e.target.value })} required />
          <input placeholder="ISBN" value={form.isbn} onChange={e => setForm({ ...form, isbn: e.target.value })} />
          <input placeholder="Year" type="number" value={form.year} onChange={e => setForm({ ...form, year: e.target.value })} />
          <select value={form.categoryId} onChange={e => setForm({ ...form, categoryId: e.target.value })}>
            <option value="">-- Category --</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
          <button type="submit">Save</button>
        </form>
      )}

      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
        <thead>
          <tr style={{ background: '#f0f0f0' }}>
            <th style={{ padding: '0.5rem', textAlign: 'left' }}>Title</th>
            <th style={{ padding: '0.5rem', textAlign: 'left' }}>Author</th>
            <th style={{ padding: '0.5rem', textAlign: 'left' }}>Category</th>
            <th style={{ padding: '0.5rem', textAlign: 'left' }}>Available</th>
            <th style={{ padding: '0.5rem', textAlign: 'left' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map(book => (
            <tr key={book.id} style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '0.5rem' }}>{book.title}</td>
              <td style={{ padding: '0.5rem' }}>{book.author}</td>
              <td style={{ padding: '0.5rem' }}>{book.category || '-'}</td>
              <td style={{ padding: '0.5rem' }}>{book.available ? 'Yes' : 'No'}</td>
              <td style={{ padding: '0.5rem' }}>
                <button onClick={() => handleDelete(book.id)} style={{ color: 'red', background: 'none', border: 'none', cursor: 'pointer' }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
