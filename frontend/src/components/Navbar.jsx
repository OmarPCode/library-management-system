import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav style={{ background: '#1a1a2e', padding: '1rem 2rem', display: 'flex', gap: '2rem', alignItems: 'center' }}>
      <span style={{ color: '#e94560', fontWeight: 'bold', fontSize: '1.2rem' }}>ITESO Library</span>
      <Link to="/books" style={{ color: '#fff', textDecoration: 'none' }}>Books</Link>
      <Link to="/loans" style={{ color: '#fff', textDecoration: 'none' }}>Loans</Link>
      <Link to="/categories" style={{ color: '#fff', textDecoration: 'none' }}>Categories</Link>
      <Link to="/users" style={{ color: '#fff', textDecoration: 'none' }}>Users</Link>
    </nav>
  )
}
