import type { ReactNode } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import CaseStudyMeta, { type CaseStudyMetaItem } from './CaseStudyMeta'
import Figure from './Figure'
import Logo from './Logo'
import '../styles/Home.css'
import '../styles/CaseStudyPage.css'

type CaseStudyPageProps = {
  title: string
  tag: string
  cover: { src: string; alt: string }
  meta: CaseStudyMetaItem[]
  next: { title: string; to: string }
  // <section>s of text, with <Figure>s between them.
  children: ReactNode
}

// A full case study, all in one card like an open one on the homepage: title
// and tag, the cover, the details, then the text.
function CaseStudyPage({ title, tag, cover, meta, next, children }: CaseStudyPageProps) {
  return (
    <article className='home-page case-study-page'>
      <header className='home-header'>
        <p className='home-header__name'>
          <Link to='/' className='case-study-page__home'>
            <Logo className='home-header__logo' />
            Karl Simmer
          </Link>
        </p>
        <p>Tallinn, Estonia</p>
      </header>

      <Link to='/' className='home-links__pill case-study-page__back'>
        <ArrowLeft size={16} strokeWidth={1.75} aria-hidden='true' />
        Back
      </Link>

      <div className='case-study-page__card'>
        <div className='case-study-page__title'>
          <h1>{title}</h1>
          <p>{tag}</p>
        </div>

        <Figure images={[cover]} />
        <CaseStudyMeta items={meta} />
        {children}
      </div>

      <nav className='home-links' aria-label='More work'>
        <Link to='/' className='home-links__pill'>All work</Link>
        <Link to={next.to} className='home-links__pill'>Next: {next.title}</Link>
      </nav>
    </article>
  )
}

export default CaseStudyPage
