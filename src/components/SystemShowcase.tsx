import { BarChart3, Database, MonitorSmartphone, ServerCog, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { architectureNodeIds, clientLogos } from '../data'
import type { ArchitectureNodeId } from '../data'
import { useCopy } from '../i18n'
import { LogoImage } from './Shared'
import type { PageProps } from './Shared'
import { Card, CardContent } from './ui/card'
import { Reveal } from './ui/reveal'

const archIcons: Record<ArchitectureNodeId, typeof Database> = {
  client: MonitorSmartphone,
  api: ServerCog,
  auth: ShieldCheck,
  database: Database,
  reports: BarChart3,
}

export function ArchitectureBlueprint({ language }: PageProps) {
  const copy = useCopy(language)
  const { architecture } = copy
  const [active, setActive] = useState<ArchitectureNodeId>('client')
  const node = architecture.nodes[active]

  return (
    <section className="section" id="architecture">
      <div className="wrap">
        <Reveal variant="blur">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{architecture.eyebrow}</p>
              <h2>{architecture.title}</h2>
              <p className="section-subtitle">{architecture.subtitle}</p>
            </div>
          </div>
        </Reveal>

        <Reveal variant="scale" delay={60}>
          <div className="arch-shell">
            <div className="arch-canvas" role="group" aria-label={architecture.previewLabel}>
              {architectureNodeIds.map((id, idx) => {
                const Icon = archIcons[id]
                const item = architecture.nodes[id]
                const selected = id === active
                return (
                  <div key={id} className="arch-node-group">
                    <button
                      type="button"
                      className={`arch-node ${selected ? 'is-selected' : ''}`}
                      aria-pressed={selected}
                      onClick={() => setActive(id)}
                    >
                      <Icon size={22} aria-hidden="true" />
                      <span className="arch-node-title">{item.title}</span>
                      <span className="arch-node-short">{item.short}</span>
                    </button>
                    {idx < architectureNodeIds.length - 1 && (
                      <span className="arch-arrow" aria-hidden="true" />
                    )}
                  </div>
                )
              })}
            </div>

            <Card key={active} className="arch-inspector">
              <CardContent className="arch-inspector-grid">
                <div>
                  <p className="arch-field-label">{architecture.roleLabel}</p>
                  <h3>{node.title}</h3>
                  <p className="arch-field-body">{node.role}</p>
                </div>
                <div>
                  <p className="arch-field-label">{architecture.detailsLabel}</p>
                  <p className="arch-field-body">{node.details}</p>
                </div>
                <div>
                  <p className="arch-field-label">{architecture.stackLabel}</p>
                  <ul className="arch-practices">
                    {node.practices.map(practice => (
                      <li key={practice}>{practice}</li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function ClientMarquee({ language }: PageProps) {
  const copy = useCopy(language)

  if (clientLogos.length === 0) return null

  return (
    <section className="section clients-section" id="clients">
      <div className="wrap">
        <div className="clients-header">
          <div>
            <h2>{copy.home.clientTitle}</h2>
            <p className="section-subtitle">{copy.home.clientSubtitle}</p>
          </div>
        </div>
      </div>

      <div className="client-marquee">
        <div className="client-marquee-track">
          <ul className="client-grid">
            {clientLogos.map(({ id, logo }) => (
              <li key={id} data-project={id}>
                <LogoImage asset={logo} name={copy.work.projects[id].title} />
              </li>
            ))}
          </ul>
          <ul className="client-marquee-clone" aria-hidden="true">
            {clientLogos.map(({ id, logo }) => (
              <li key={`${id}-clone`} data-project={id}>
                <LogoImage asset={logo} name="" decorative />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
