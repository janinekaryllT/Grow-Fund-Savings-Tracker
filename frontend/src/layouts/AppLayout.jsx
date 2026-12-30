import { NavLink, Outlet } from 'react-router-dom'

import { Logo } from '../components/Logo'
import { useAuth } from '../hooks/useAuth'

const links = [
  { to: '/', label: 'Home', icon: 'M3 11 12 3l9 8v10h-6v-6H9v6H3z' },
  { to: '/money', label: 'Budget & Expenses', shortLabel: 'Budget', icon: 'M7 4v16M3 8l4-4 4 4M17 20V4M13 16l4 4 4-4' },
  { to: '/categories', label: 'Categories', icon: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z' },
  { to: '/settings', label: 'Settings', icon: 'M4 7h16M4 17h16M9 4v6M15 14v6' },
]

export function AppLayout() {
  const { logout } = useAuth()

  return (
    <div className="min-h-screen bg-base-200">
      <header className="sticky top-0 z-10 bg-neutral text-neutral-content">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-2">
          <NavLink to="/" className="mr-auto flex items-center gap-2 text-xl font-bold">
            <Logo />
            Grow Fund
          </NavLink>
          <nav className="hidden gap-1 md:flex" aria-label="Main menu">
            {links.map(({ to, label }) => (
              <NavLink key={to} to={to} className="rounded-field px-3 py-2 aria-[current=page]:bg-white/15">
                {label}
              </NavLink>
            ))}
          </nav>
          <button className="btn btn-sm" onClick={logout}>Log out</button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pt-8 pb-28 md:pb-12">
        <Outlet />
      </main>

      <nav className="fixed inset-x-0 bottom-0 z-10 grid grid-cols-4 bg-neutral text-neutral-content md:hidden" aria-label="Main menu">
        {links.map(({ to, label, shortLabel, icon }) => (
          <NavLink key={to} to={to} className="flex flex-col items-center gap-1 py-2 text-xs aria-[current=page]:bg-white/15">
            <svg className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={icon} />
            </svg>
            {shortLabel ?? label}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
