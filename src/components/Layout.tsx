import { NavLink, Outlet } from 'react-router-dom'
import { ThemeToggle } from './ThemeToggle'

export function Layout() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <NavLink className="brand" to="/">TaskFlow</NavLink>
        <nav className="main-nav" aria-label="Navigation principale">
          <NavLink to="/projects">Projets</NavLink>
          <NavLink to="/projects/new">Nouveau projet</NavLink>
          <NavLink to="/proposals">À propos</NavLink>
        </nav>
        <ThemeToggle />
      </header>
      <main className="page-content">
        <Outlet />
      </main>
    </div>
  )
}
