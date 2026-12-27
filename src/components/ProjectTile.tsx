import { Link, useNavigate } from 'react-router-dom'
import Cover, { type CoverImage } from './Cover'
import type { PictureImage } from './Picture'
import '../styles/ProjectTile.css'

export type Project = {
  slug: string
  title: string
  tag: string
  summary: string
  cover: CoverImage[]
  screens?: PictureImage[]
}

function ProjectTile({ project }: { project: Project }) {
  const navigate = useNavigate()
  const screens = project.screens ?? []
  const to = `/story/${project.slug}`

  return (
    <article className='case-study project-tile'>
      <h2>
        <Link to={to} viewTransition className='case-study__heading project-tile__link'>
          <span className='case-study__title'>{project.title}</span>
          <span className='case-study__tag'>{project.tag}</span>
        </Link>
      </h2>
      {/* On touch the cover lies above the link so it can be swiped, and takes the tap itself. */}
      <Cover
        slides={[project.cover, ...screens.map((screen) => [screen])]}
        transitionName={`cover-${project.slug}`}
        onClick={() => navigate(to, { viewTransition: true })}
      />
      <p className='project-tile__summary'>{project.summary}</p>
    </article>
  )
}

export default ProjectTile
