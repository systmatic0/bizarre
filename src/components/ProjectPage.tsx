import type { ReactNode } from 'react'
import CaseStudyPage from './CaseStudyPage'
import type { CaseStudyMetaItem } from './CaseStudyMeta'
import Cover from './Cover'
import type { Project } from './ProjectTile'

type ProjectPageProps = {
  project: Project
  meta: CaseStudyMetaItem[]
  children: ReactNode
}

function ProjectPage({ project, meta, children }: ProjectPageProps) {
  return (
    <CaseStudyPage
      slug={project.slug}
      title={project.title}
      tag={project.tag}
      cover={<Cover slides={[project.cover]} transitionName={`cover-${project.slug}`} />}
      meta={meta}
      hasViewTransition
    >
      {children}
    </CaseStudyPage>
  )
}

export default ProjectPage
