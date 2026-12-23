import { Link, useLocation } from 'react-router-dom'
import '../styles/HeaderNav.css'

const items = [
  { to: '/', label: 'Work' },
  { to: '/photos', label: 'Photos' },
]

function HeaderNav() {
  const { pathname } = useLocation()
  const current = pathname.startsWith('/photos') ? '/photos' : '/'

  return (
    <nav className='header-nav' aria-label='Pages'>
      {items.map((item) => {
        const isCurrent = item.to === current
        return (
          <Link
            key={item.to}
            to={item.to}
            className={`header-nav__link${isCurrent ? ' is-current' : ''}`}
            aria-current={isCurrent ? 'page' : undefined}
          >
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}

export default HeaderNav
