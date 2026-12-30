import { Link } from 'react-router-dom'

const year = new Date().getFullYear()

const links = [
  { to: '/', label: 'Home' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/about', label: 'About' },
  { to: '/login', label: 'Log in' },
]

// Only GitHub has a real address so far. An entry without an href shows as a plain icon.
const socials = [
  {
    label: 'GitHub',
    href: 'https://github.com/Ansh24-09/messfit',
    path: 'M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.36-3.88-1.36-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.7 5.38-5.26 5.67.41.36.78 1.06.78 2.13v3.16c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z',
  },
  {
    label: 'LinkedIn',
    path: 'M3 3h4v4H3zM3 9h4v12H3zM9 9h4v1.7c.7-1.2 2-2 3.7-2 3 0 4.3 1.9 4.3 5V21h-4v-6.6c0-1.5-.5-2.4-1.8-2.4-1.4 0-2.2 1-2.2 2.6V21H9z',
  },
  {
    label: 'Instagram',
    path: 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3Zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.3-3.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z',
  },
]

function SocialIcon({ path }) {
  return (
    <svg viewBox="0 0 24 24" className="size-6 fill-current" fillRule="evenodd" aria-hidden="true">
      <path d={path} />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="bg-ink text-base text-steel">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-4 pt-8">
        <ul className="flex flex-wrap gap-x-6">
          {links.map(({ to, label }) => (
            <li key={to}>
              <Link to={to} className="block py-2 underline-offset-4 hover:underline">
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="flex gap-2">
          {socials.map(({ label, href, path }) => (
            <li key={label}>
              {href ? (
                <a href={href} aria-label={label} className="grid size-11 place-items-center rounded-full hover:bg-steel/15">
                  <SocialIcon path={path} />
                </a>
              ) : (
                <span title={`${label} (coming soon)`} className="grid size-11 place-items-center opacity-60">
                  <SocialIcon path={path} />
                  <span className="sr-only">{label} (coming soon)</span>
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
      <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-2 pt-4 pb-8">
        <p>© {year} MessFit</p>
        <p>General wellness information only, not medical advice.</p>
      </div>
    </footer>
  )
}
