import { Layers, LockKeyhole } from 'lucide-react'
import { useState } from 'react'
import type { Project } from '../data'
import { useCopy } from '../i18n'
import { DiagonalArrow, ExternalLink, LogoImage } from './Shared'
import type { PageProps } from './Shared'
import { Button } from './ui/button'
import { ModalDialog } from './ui/dialog'
import { Empty } from './ui/empty'

export function ProjectList({
  language,
  projects,
  enableDetails = false,
}: PageProps & { projects: readonly Project[]; enableDetails?: boolean }) {
  const copy = useCopy(language)
  const [selected, setSelected] = useState<Project | null>(null)

  if (projects.length === 0) {
    return <Empty icon={<Layers size={28} />} title={copy.work.empty} />
  }

  const selectedCopy = selected ? copy.work.projects[selected.id] : null

  return (
    <>
      <ul className="project-grid">
        {projects.map(project => {
          const item = copy.work.projects[project.id]
          const image = project.screenshot ?? project.logo
          return (
            <li
              key={project.id}
              id={project.id}
              data-project={project.id}
              className={image ? 'project-card' : 'project-card project-card-text'}
            >
              {image && (
                <div className="project-image">
                  {project.screenshot ? (
                    <LogoImage
                      asset={project.screenshot}
                      name={item.title}
                      className="project-screenshot"
                      fallback={<LogoImage asset={project.logo} name={item.title} />}
                    />
                  ) : (
                    <LogoImage asset={project.logo} name={item.title} />
                  )}
                </div>
              )}
              <div className="project-info">
                <p className="project-category">{copy.work.categories[project.category]}</p>
                <h3>
                  <bdi>{item.title}</bdi>
                </h3>
                <p className="project-copy">{item.body}</p>
                <div className="project-actions-row">
                  {project.isPrivate ? (
                    <p className="private-project">
                      <LockKeyhole size={16} aria-hidden="true" />
                      {copy.ui.privateProject}
                    </p>
                  ) : (
                    <ExternalLink
                      url={project.url}
                      label={`${copy.ui.visit} ${item.title}`}
                      detail={copy.ui.external}
                      className="text-link"
                    >
                      {copy.ui.visit}
                      <DiagonalArrow />
                    </ExternalLink>
                  )}
                  {enableDetails && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelected(project)}
                    >
                      {copy.ui.viewDetails}
                    </Button>
                  )}
                </div>
              </div>
            </li>
          )
        })}
      </ul>

      {enableDetails && selected && selectedCopy && (
        <ModalDialog
          open={Boolean(selected)}
          onOpenChange={open => {
            if (!open) setSelected(null)
          }}
          title={selectedCopy.title}
          description={copy.work.categories[selected.category]}
          closeLabel={copy.ui.closeDialog}
        >
          <div className="case-study-compact">
            <div className="case-study-block">
              <p className="case-study-label">{copy.work.problemLabel}</p>
              <p className="case-study-text">{selectedCopy.problem}</p>
            </div>

            <div className="case-study-block">
              <p className="case-study-label">{copy.work.solutionLabel}</p>
              <p className="case-study-text">{selectedCopy.solution}</p>
            </div>

            <div className="case-study-block">
              <p className="case-study-label">{copy.work.modulesLabel}</p>
              <ul className="case-study-modules">
                {selectedCopy.modules.map(mod => (
                  <li key={mod}>{mod}</li>
                ))}
              </ul>
            </div>

            {!selected.isPrivate && selected.url && (
              <div className="case-study-footer">
                <ExternalLink
                  url={selected.url}
                  label={`${copy.ui.visit} ${selectedCopy.title}`}
                  detail={copy.ui.external}
                  className="action"
                >
                  {copy.ui.visit}
                  <DiagonalArrow />
                </ExternalLink>
              </div>
            )}
          </div>
        </ModalDialog>
      )}
    </>
  )
}
