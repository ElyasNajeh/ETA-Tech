import { LockKeyhole } from 'lucide-react'
import type { Project } from '../data'
import { useCopy } from '../i18n'
import { DiagonalArrow, ExternalLink, LogoImage } from './Shared'
import type { PageProps } from './Shared'

export function ProjectList({ language, projects }: PageProps & { projects: readonly Project[] }) {
  const copy = useCopy(language)
  if (projects.length === 0) return <p className="project-copy">{copy.work.empty}</p>

  return <ul className="project-grid">
    {projects.map(project => {
      const { title, body } = copy.work.projects[project.id]
      const image = project.screenshot ?? project.logo
      return <li key={project.id} data-project={project.id} className={image ? 'project-card' : 'project-card project-card-text'}>
        {image && <div className="project-image">
          {project.screenshot
            ? <LogoImage
                asset={project.screenshot} name={title} className="project-screenshot"
                fallback={<LogoImage asset={project.logo} name={title} />}
              />
            : <LogoImage asset={project.logo} name={title} />}
        </div>}
        <div className="project-info">
          <p className="project-category">{copy.work.categories[project.category]}</p>
          <h3><bdi>{title}</bdi></h3>
          <p className="project-copy">{body}</p>
          {project.isPrivate
            ? <p className="private-project"><LockKeyhole size={16} aria-hidden="true" />{copy.ui.privateProject}</p>
            : <ExternalLink url={project.url} label={`${copy.ui.visit} · ${title}`} detail={copy.ui.external} className="text-link">
                {copy.ui.visit}<DiagonalArrow />
              </ExternalLink>}
        </div>
      </li>
    })}
  </ul>
}
