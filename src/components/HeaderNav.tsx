import { Link, useLocation } from 'react-router-dom'
import '../styles/HeaderNav.css'

const items = [
  { to: '/', label: 'Work' },
  { to: '/photos', label: 'Photos' },
]

// The site's pages, at the right of the header, a star on the current one.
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
            {/* On every link, shown on the current one: the links keep their widths whichever page it is. */}
            <i className='header-nav__star' aria-hidden='true'>✦</i>
            <b className='header-nav__label'>{item.label}</b>
          </Link>
        )
      })}
    </nav>
  )
}

export default HeaderNav
