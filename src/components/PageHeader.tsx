import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import Logo from './Logo'
import HeaderNav from './HeaderNav'
import '../styles/Home.css'
import '../styles/CaseStudyPage.css'

function PageHeader({ hasBack = true, hasViewTransition }: { hasBack?: boolean; hasViewTransition?: boolean }) {
  return (
    <>
      <header className='home-header'>
        <p className='home-header__name'>
          <Link to='/' className='home-header__home'>
            <Logo className='home-header__logo' />
            Karl Simmer
          </Link>
        </p>
        <HeaderNav />
      </header>

      {hasBack && (
        <Link to='/' viewTransition={hasViewTransition} className='home-links__pill case-study-page__back'>
          <ArrowLeft size={16} strokeWidth={1.75} aria-hidden='true' />
          Back
        </Link>
      )}
    </>
  )
}

export default PageHeader
