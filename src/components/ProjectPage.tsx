import type { ReactNode } from 'react'
import CaseStudyPage from './CaseStudyPage'
import type { CaseStudyMetaItem } from './CaseStudyMeta'
import Cover from './Cover'
import type { Project } from './ProjectTile'

type ProjectPageProps = {
  project: Project
  meta: CaseStudyMetaItem[]
  next: Project
  children: ReactNode
}

function ProjectPage({ project, meta, next, children }: ProjectPageProps) {
  return (
    <CaseStudyPage
      title={project.title}
      tag={project.tag}
      cover={<Cover slides={[project.cover]} transitionName={`cover-${project.slug}`} />}
      meta={meta}
      next={{ title: next.title, to: `/story/${next.slug}` }}
      hasViewTransition
    >
      {children}
    </CaseStudyPage>
  )
}

export default ProjectPage
