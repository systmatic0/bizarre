import { useLocation } from 'react-router-dom'
import { ContactLinkList } from './contactLinks'

// The contact links, then the year and place. On Work and Photos, only the
// latter: Work has the links at the top already.
function SiteFooter() {
  const { pathname } = useLocation()

  return (
    <footer className='site-footer'>
      {pathname !== '/' && pathname !== '/photos' && <ContactLinkList className='site-footer__links' ariaLabel='Contact' />}
      <p className='site-footer__note'>2026 Tallinn</p>
    </footer>
  )
}

export default SiteFooter
