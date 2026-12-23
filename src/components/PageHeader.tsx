import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import Logo from './Logo'
import HeaderNav from './HeaderNav'
import '../styles/Home.css'
import '../styles/CaseStudyPage.css'

// Name and pages, then a Back button to the homepage: the top of every page
// but the homepage. The Back button only where asked for.
function PageHeader({ hasBack = true }: { hasBack?: boolean }) {
  return (
    <>
      <header className='home-header'>
        <p className='home-header__name'>
          <Link to='/' className='case-study-page__home'>
            <Logo className='home-header__logo' />
            Karl Simmer
          </Link>
        </p>
        <HeaderNav />
      </header>

      {hasBack && (
        <Link to='/' className='home-links__pill case-study-page__back'>
          <ArrowLeft size={16} strokeWidth={1.75} aria-hidden='true' />
          Back
        </Link>
      )}
    </>
  )
}

export default PageHeader
