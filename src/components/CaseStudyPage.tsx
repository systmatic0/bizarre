import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import CaseStudyMeta, { type CaseStudyMetaItem } from './CaseStudyMeta'
import PageHeader from './PageHeader'
import '../styles/Home.css'
import '../styles/CaseStudyPage.css'

type CaseStudyPageProps = {
  title: string
  tag: string
  cover: ReactNode
  meta: CaseStudyMetaItem[]
  next: { title: string; to: string }
  hasViewTransition?: boolean
  children: ReactNode
}

function CaseStudyPage({ title, tag, cover, meta, next, hasViewTransition, children }: CaseStudyPageProps) {
  return (
    <article className='home-page case-study-page'>
      <PageHeader hasViewTransition={hasViewTransition} />

      <div className='case-study-page__card'>
        <div className='case-study-page__title'>
          <h1>{title}</h1>
          <p>{tag}</p>
        </div>

        {cover}
        <CaseStudyMeta items={meta} />
        {children}
      </div>

      <nav className='home-links' aria-label='More work'>
        <Link to='/' viewTransition={hasViewTransition} className='home-links__pill'>All work</Link>
        <Link to={next.to} className='home-links__pill'>Next: {next.title}</Link>
      </nav>
    </article>
  )
}

export default CaseStudyPage
