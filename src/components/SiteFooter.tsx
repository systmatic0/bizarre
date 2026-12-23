import { useLocation } from 'react-router-dom'
import { contactLinks, externalLink } from './contactLinks'

function SiteFooter() {
  const { pathname } = useLocation()

  return (
    <footer className='site-footer'>
      {pathname !== '/' && pathname !== '/photos' && (
        <nav className='site-footer__links' aria-label='Contact'>
          {contactLinks.map(({ label, href }) => (
            <a key={label} href={href} {...externalLink(href)}>
              {label}
            </a>
          ))}
        </nav>
      )}
      <p className='site-footer__note'>Tallinn 2026</p>
    </footer>
  )
}

export default SiteFooter
