import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import CaseStudyMeta, { type CaseStudyMetaItem } from './CaseStudyMeta'
import PageHeader from './PageHeader'
import { getNextStory } from '../pages/story/stories'
import '../styles/Home.css'
import '../styles/CaseStudyPage.css'

type CaseStudyPageProps = {
  slug: string
  title: string
  tag: string
  cover: ReactNode
  meta: CaseStudyMetaItem[]
  hasViewTransition?: boolean
  children: ReactNode
}

function CaseStudyPage({ slug, title, tag, cover, meta, hasViewTransition, children }: CaseStudyPageProps) {
  const next = getNextStory(slug)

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
        <Link to={`/story/${next.slug}`} className='home-links__pill'>Next: {next.title}</Link>
      </nav>
    </article>
  )
}

export default CaseStudyPage
