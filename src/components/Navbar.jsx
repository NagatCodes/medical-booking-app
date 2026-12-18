import { Link, NavLink } from 'react-router-dom'
import useAppStore from '../stores/useAppStore'

const links = [
  { to: '/', label: 'Doctors' },
  { to: '/book', label: 'Book' },
  { to: '/appointments', label: 'My appointments' },
  { to: '/profile', label: 'Profile' },
]

export default function Navbar() {
  const { theme, toggleTheme, favorites } = useAppStore()

  return (
    <nav className="navbar navbar-expand-md bg-body border-bottom">
      <div className="container">
        <Link className="navbar-brand brand" to="/">
          Care<span>Slot</span>
        </Link>
        <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#menu" aria-label="Toggle menu">
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="menu">
          <ul className="navbar-nav me-auto">
            {links.map((l) => (
              <li className="nav-item" key={l.to}>
                <NavLink end={l.to === '/'} to={l.to} className="nav-link">
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <span className="me-3 small text-body-secondary">Favorites: {favorites.length}</span>
          <button className="btn btn-sm btn-outline-secondary" onClick={toggleTheme}>
            {theme === 'light' ? 'Dark mode' : 'Light mode'}
          </button>
        </div>
      </div>
    </nav>
  )
}
