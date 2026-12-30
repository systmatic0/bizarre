import type { MouseEvent } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Logo from './Logo'
import HeaderNav from './HeaderNav'
import '../styles/Home.css'
import '../styles/CaseStudyPage.css'

type PageHeaderProps = {
  hasBack?: boolean
  hasViewTransition?: boolean
  /** Back returns to the page the visitor came from, not to the front page. */
  returnsToPrevious?: boolean
}

function PageHeader({ hasBack = true, hasViewTransition, returnsToPrevious }: PageHeaderProps) {
  const navigate = useNavigate()
  const { key } = useLocation()

  // The key is 'default' on the first page of a visit; the referrer then tells if another page, such as the game, led here.
  const goBack = (event: MouseEvent) => {
    const hasPrevious = window.history.length > 1 && (key !== 'default' || document.referrer !== '')
    if (!returnsToPrevious || !hasPrevious || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    navigate(-1)
  }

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
        <Link to='/' onClick={goBack} viewTransition={hasViewTransition} className='home-links__pill case-study-page__back'>
          <ArrowLeft size={16} strokeWidth={1.75} aria-hidden='true' />
          Back
        </Link>
      )}
    </>
  )
}

export default PageHeader
