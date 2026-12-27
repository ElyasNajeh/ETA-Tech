import { Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { projects, serviceFeedbackConfig } from '../data'
import type { ServiceId } from '../data'
import { useCopy } from '../i18n'
import { route } from '../config'
import type { Language } from '../config'
import { ExternalLink } from './Shared'

export function ServiceRating({ language, serviceId }: { language: Language; serviceId: ServiceId }) {
  const copy = useCopy(language)
  const item = copy.services.items[serviceId]
  const config = serviceFeedbackConfig[serviceId]

  if (config.rating === null || config.reviewCount <= 0) return null

  const fullStars = Math.round(config.rating)

  return (
    <div className="service-feedback-card" aria-label={`${copy.services.feedbackTitle}: ${item.title}`}>
      <div className="service-stars-row">
        <div className="service-stars" role="img" aria-label={item.ratingLabel}>
          {[1, 2, 3, 4, 5].map(star => (
            <Star
              key={star}
              size={16}
              aria-hidden="true"
              className={star <= fullStars ? 'star-filled' : 'star-empty'}
              fill={star <= fullStars ? 'currentColor' : 'none'}
            />
          ))}
        </div>
        <span className="service-rating-score tabular-nums">
          {config.rating.toFixed(1)} / 5
        </span>
        <span className="service-rating-caption">
          ({config.reviewCount} {copy.services.reviewsLabel})
        </span>
      </div>

      <blockquote className="service-feedback-quote">
        “{item.quote}”
      </blockquote>

      <div className="service-feedback-author">
        <strong>{item.quoteAuthor}</strong>
        <span>{item.quoteRole}</span>
      </div>

      {config.referenceProjectIds.length > 0 && (
        <div className="service-ref-projects">
          <span className="service-ref-label">{copy.services.linkedProjectsLabel}:</span>
          <div className="service-ref-tags">
            {config.referenceProjectIds.map(pid => {
              const project = projects.find(p => p.id === pid)
              const title = copy.work.projects[pid].title
              if (!project) return null
              if (!project.isPrivate && project.url) {
                return (
                  <ExternalLink
                    key={pid}
                    url={project.url}
                    label={`${copy.ui.visit} ${title}`}
                    detail={copy.ui.external}
                    className="service-ref-tag"
                  >
                    <bdi>{title}</bdi>
                  </ExternalLink>
                )
              }
              return (
                <Link
                  key={pid}
                  to={`${route(language, 'work')}#${pid}`}
                  className="service-ref-tag"
                >
                  <bdi>{title}</bdi>
                </Link>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
