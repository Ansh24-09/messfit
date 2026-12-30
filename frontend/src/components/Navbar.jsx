import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/about', label: 'About' },
]

function linkClass({ isActive }) {
  const underline = isActive ? 'underline' : 'hover:underline'
  return `block py-2 font-medium decoration-2 underline-offset-8 ${underline}`
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="bg-turmeric">
      <nav aria-label="Main" className="wrap flex flex-wrap items-center gap-x-8 py-3">
        <Link to="/" onClick={close} className="mr-auto py-2 text-2xl font-extrabold font-stretch-85%">
          MessFit
        </Link>

        <ul
          id="main-links"
          className={`${open ? 'block' : 'hidden'} order-last w-full border-t-2 border-ink py-2 md:order-none md:flex md:w-auto md:gap-8 md:border-0 md:py-0`}
        >
          {links.map(({ to, label }) => (
            <li key={to}>
              <NavLink to={to} end onClick={close} className={linkClass}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex gap-1">
          <Link
            to="/login"
            onClick={close}
            aria-label="Log in"
            className="grid size-11 place-items-center rounded-full hover:bg-ink/10"
          >
            <svg viewBox="0 0 24 24" className="size-7 fill-none stroke-current stroke-2" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <circle cx="12" cy="10" r="3.5" />
              <path d="M5.5 19.5c1.5-3 4-4 6.5-4s5 1 6.5 4" />
            </svg>
          </Link>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="main-links"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-ink/10 md:hidden"
          >
            <svg viewBox="0 0 24 24" className="size-7 stroke-current stroke-2" aria-hidden="true">
              <path d={open ? 'M5 5l14 14M19 5L5 19' : 'M3 6h18M3 12h18M3 18h18'} />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  )
}
