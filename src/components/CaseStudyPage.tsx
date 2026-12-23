import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import CaseStudyMeta, { type CaseStudyMetaItem } from './CaseStudyMeta'
import Figure from './Figure'
import PageHeader from './PageHeader'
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
      <PageHeader />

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
