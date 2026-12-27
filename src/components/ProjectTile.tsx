import { Link } from 'react-router-dom'
import Cover, { type CoverImage } from './Cover'
import type { PictureImage } from './Picture'
import '../styles/ProjectTile.css'

export type Project = {
  slug: string
  title: string
  tag: string
  cover: CoverImage[]
  /** More images for the story page. */
  screens?: PictureImage[]
}

function ProjectTile({ project }: { project: Project }) {
  const to = `/story/${project.slug}`

  return (
    <article className='case-study project-tile'>
      <h2>
        <Link to={to} viewTransition className='case-study__heading project-tile__link'>
          <span className='case-study__title'>{project.title}</span>
          <span className='case-study__tag'>{project.tag}</span>
        </Link>
      </h2>
      <Cover slides={[project.cover]} transitionName={`cover-${project.slug}`} />
    </article>
  )
}

export default ProjectTile
