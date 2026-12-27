import { useState } from 'react'
import { devStageIds } from '../data'
import type { DevStageId } from '../data'
import { useCopy } from '../i18n'
import type { PageProps } from './Shared'
import { Card, CardContent } from './ui/card'
import { Reveal } from './ui/reveal'

export function DevelopmentCycle({ language }: PageProps) {
  const copy = useCopy(language)
  const { devCycle } = copy
  const [active, setActive] = useState<DevStageId>('discovery')

  const current = devCycle.stages[active]

  return (
    <section className="section section-tinted" id="development-cycle">
      <div className="wrap">
        <Reveal variant="blur">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{devCycle.eyebrow}</p>
              <h2>{devCycle.title}</h2>
              <p className="section-subtitle">{devCycle.subtitle}</p>
            </div>
          </div>
        </Reveal>

        <Reveal variant="scale" delay={60}>
          <div className="latex-diagram-frame">
            <div className="tikz-stage-track">
              <div className="tikz-feedback-wrap" aria-hidden="true">
                <span className="tikz-feedback-label">{devCycle.feedbackLabel}</span>
                <svg className="tikz-feedback-arc" viewBox="0 0 1000 72" fill="none" preserveAspectRatio="none">
                  <defs>
                    <marker id="tikz-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M0 1 L10 5 L0 9 z" fill="var(--accent)" />
                    </marker>
                  </defs>
                  <path
                    className="tikz-draw-path"
                    d="M 700 66 L 700 22 Q 700 10 688 10 L 512 10 Q 500 10 500 22 L 500 64"
                    stroke="var(--accent)"
                    strokeWidth="1.6"
                    strokeDasharray="6 5"
                    markerEnd="url(#tikz-arrow)"
                  />
                </svg>
              </div>

              <ol className="tikz-nodes" role="list">
                {devStageIds.map((id, index) => {
                  const stage = devCycle.stages[id]
                  const isActive = id === active
                  return (
                    <li key={id} className="tikz-node-wrap">
                      <button
                        type="button"
                        className={`tikz-node ${isActive ? 'is-active' : ''}`}
                        aria-pressed={isActive}
                        onClick={() => setActive(id)}
                        onMouseEnter={() => setActive(id)}
                      >
                        <span className="tikz-node-code">
                          <bdi>{stage.code}</bdi>
                        </span>
                        <span className="tikz-node-title">{stage.title}</span>
                        <span className="tikz-node-duration">{stage.duration}</span>
                      </button>
                      {index < devStageIds.length - 1 && (
                        <span className="tikz-connector" aria-hidden="true" />
                      )}
                    </li>
                  )
                })}
              </ol>
            </div>

            <Card key={active} className="tikz-detail-card">
              <CardContent className="tikz-detail-grid">
                <div>
                  <div className="tikz-detail-head">
                    <span className="tikz-detail-code">
                      <bdi>{current.code}</bdi>
                    </span>
                    <h3>{current.title}</h3>
                  </div>
                  <p className="tikz-detail-summary">{current.summary}</p>
                </div>
                <dl className="tikz-detail-meta">
                  <div>
                    <dt>{devCycle.deliverableLabel}</dt>
                    <dd>{current.deliverable}</dd>
                  </div>
                  <div>
                    <dt>{devCycle.durationLabel}</dt>
                    <dd>{current.duration}</dd>
                  </div>
                  <div>
                    <dt>{devCycle.clientInputLabel}</dt>
                    <dd>{current.clientInput}</dd>
                  </div>
                </dl>
              </CardContent>
            </Card>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
