import { FolderKanban, GitBranch, LineChart, ShoppingCart } from 'lucide-react'
import { useState } from 'react'
import { route } from '../config'
import { problemIds, projects, roiDefaults } from '../data'
import type { ProblemId } from '../data'
import { useCopy } from '../i18n'
import { Action } from './Shared'
import type { PageProps } from './Shared'
import { AnimatedNumber } from './ui/animated-number'
import { Card, CardContent } from './ui/card'
import { Label } from './ui/label'
import { Reveal } from './ui/reveal'
import { Switch } from './ui/switch'
import { TabPanel, TabsList } from './ui/tabs'

const problemIcons: Record<ProblemId, typeof FolderKanban> = {
  paper: FolderKanban,
  branches: GitBranch,
  orders: ShoppingCart,
  reporting: LineChart,
}

export function SolutionFinder({ language }: PageProps) {
  const copy = useCopy(language)
  const { problems } = copy
  const [selected, setSelected] = useState<ProblemId>('paper')

  const options = problemIds.map(id => {
    const Icon = problemIcons[id]
    return {
      value: id,
      label: problems.items[id].title,
      icon: <Icon size={17} aria-hidden="true" />,
    }
  })

  const active = problems.items[selected]
  const exampleProject = projects.find(p => p.id === active.exampleProjectId)

  return (
    <section className="section" id="problems">
      <div className="wrap">
        <Reveal variant="blur">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{problems.eyebrow}</p>
              <h2>{problems.title}</h2>
              <p className="section-subtitle">{problems.subtitle}</p>
            </div>
          </div>
        </Reveal>

        <div className="problems-grid">
          {problemIds.map((id, idx) => {
            const Icon = problemIcons[id]
            const item = problems.items[id]
            return (
              <Reveal key={id} variant="scale" delay={idx * 50} className="grid-card-reveal">
                <Card className="problem-card equal-card">
                  <CardContent className="problem-card-inner">
                    <span className="problem-icon">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <h3>{item.title}</h3>
                    <p className="problem-desc">{item.bottleneck}</p>
                  </CardContent>
                </Card>
              </Reveal>
            )
          })}
        </div>

        <Reveal variant="fade" delay={100}>
          <div className="solution-finder">
            <div className="solution-finder-head">
              <p className="eyebrow">{problems.finderEyebrow}</p>
              <h3>{problems.finderTitle}</h3>
              <p>{problems.finderSubtitle}</p>
            </div>

            <TabsList
              idPrefix="solution-finder"
              label={problems.finderTitle}
              options={options}
              value={selected}
              onValueChange={setSelected}
            />

            <TabPanel idPrefix="solution-finder" value={selected} className="solution-panel">
              <div className="solution-panel-grid">
                <div>
                  <h4>{active.title}</h4>
                  <p className="solution-body">{active.solution}</p>
                  <ul className="solution-list">
                    {active.capabilities.map(cap => (
                      <li key={cap}>{cap}</li>
                    ))}
                  </ul>
                </div>
                <div className="solution-panel-aside">
                  {exampleProject && (
                    <div className="solution-example">
                      <p className="solution-example-label">{problems.exampleLabel}</p>
                      <p className="solution-example-title">
                        <bdi>{copy.work.projects[exampleProject.id].title}</bdi>
                      </p>
                      <p className="solution-example-desc">
                        {copy.work.categories[exampleProject.category]}
                      </p>
                    </div>
                  )}
                  <Action to={`${route(language, 'services')}#${active.relatedService}`}>
                    {problems.ctaLabel}
                  </Action>
                </div>
              </div>
            </TabPanel>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function WorkflowComparison({ language }: PageProps) {
  const copy = useCopy(language)
  const { workflowCompare } = copy
  const [withEta, setWithEta] = useState(true)

  return (
    <section className="section section-tinted" id="workflow-comparison">
      <div className="wrap">
        <Reveal variant="blur">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{workflowCompare.eyebrow}</p>
              <h2>{workflowCompare.title}</h2>
              <p className="section-subtitle">{workflowCompare.subtitle}</p>
            </div>
          </div>
        </Reveal>

        <Reveal variant="scale" delay={60}>
          <div className="compare-controls">
            <span className={!withEta ? 'compare-label is-active' : 'compare-label'}>
              {workflowCompare.manualLabel}
            </span>
            <Switch
              checked={withEta}
              onCheckedChange={setWithEta}
              aria-label={withEta ? workflowCompare.withEtaLabel : workflowCompare.manualLabel}
            />
            <span className={withEta ? 'compare-label is-active' : 'compare-label'}>
              {workflowCompare.withEtaLabel}
            </span>
          </div>

          <div className="compare-grid" key={withEta ? 'eta' : 'manual'}>
            {workflowCompare.rows.map((row, idx) => (
              <Card
                key={row.area}
                className={withEta ? 'compare-item-card is-eta equal-card' : 'compare-item-card is-manual equal-card'}
              >
                <CardContent className="compare-item-inner">
                  <div className="compare-item-head">
                    <span className="support-index" aria-hidden="true">
                      <bdi>0{idx + 1}</bdi>
                    </span>
                    <span className="compare-mode-tag">
                      {withEta ? workflowCompare.withEtaLabel : workflowCompare.manualLabel}
                    </span>
                  </div>

                  <h3>{row.area}</h3>

                  <div className="compare-item-block">
                    <p className="compare-field-label">{workflowCompare.columns.state}</p>
                    <p className="compare-field-text">{withEta ? row.eta : row.manual}</p>
                  </div>

                  <div className="compare-item-block compare-item-effect">
                    <p className="compare-field-label">{workflowCompare.columns.impact}</p>
                    <p className={withEta ? 'impact-eta' : 'impact-manual'}>
                      {withEta ? row.etaImpact : row.manualImpact}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function SavingsEstimator({ language }: PageProps) {
  const copy = useCopy(language)
  const { roi } = copy
  const [teamSize, setTeamSize] = useState<number>(roiDefaults.teamSizeDefault)
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(roiDefaults.hoursDefault)

  const weeklySaved = Math.round(teamSize * hoursPerWeek * roiDefaults.reductionRatio)
  const annualHours = weeklySaved * roiDefaults.weeksPerYear
  const annualUsd = annualHours * roiDefaults.assumedHourlyRateUsd
  const numberLocale = language === 'ar' ? 'ar-EG' : 'en-US'

  return (
    <section className="section" id="savings-estimator">
      <div className="wrap">
        <Reveal variant="blur">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{roi.eyebrow}</p>
              <h2>{roi.title}</h2>
              <p className="section-subtitle">{roi.subtitle}</p>
            </div>
          </div>
        </Reveal>

        <Reveal variant="scale" delay={60}>
          <Card className="roi-card">
            <CardContent className="roi-grid">
              <div className="roi-controls">
                <div className="roi-slider-group">
                  <div className="roi-slider-head">
                    <Label htmlFor="roi-team-size">{roi.teamLabel}</Label>
                    <output htmlFor="roi-team-size" className="roi-output tabular-nums">
                      {teamSize} {roi.peopleUnit}
                    </output>
                  </div>
                  <input
                    id="roi-team-size"
                    type="range"
                    min={roiDefaults.teamSizeMin}
                    max={roiDefaults.teamSizeMax}
                    value={teamSize}
                    onChange={event => setTeamSize(Number(event.target.value))}
                    className="roi-range"
                  />
                </div>

                <div className="roi-slider-group">
                  <div className="roi-slider-head">
                    <Label htmlFor="roi-hours">{roi.hoursLabel}</Label>
                    <output htmlFor="roi-hours" className="roi-output tabular-nums">
                      {hoursPerWeek} {roi.hoursUnit}
                    </output>
                  </div>
                  <input
                    id="roi-hours"
                    type="range"
                    min={roiDefaults.hoursMin}
                    max={roiDefaults.hoursMax}
                    value={hoursPerWeek}
                    onChange={event => setHoursPerWeek(Number(event.target.value))}
                    className="roi-range"
                  />
                </div>
              </div>

              <div className="roi-results" aria-live="polite">
                <div className="roi-primary-metric">
                  <p className="roi-metric-label">{roi.annualHoursLabel}</p>
                  <p className="roi-metric-value">
                    <AnimatedNumber value={annualHours} locale={numberLocale} />
                  </p>
                </div>
                <div className="roi-secondary-metrics">
                  <div>
                    <p className="roi-metric-label">{roi.weeklySavedLabel}</p>
                    <p className="roi-sub-value">
                      <AnimatedNumber value={weeklySaved} locale={numberLocale} />
                    </p>
                  </div>
                  <div>
                    <p className="roi-metric-label">{roi.annualCostLabel}</p>
                    <p className="roi-sub-value">
                      <bdi>
                        <AnimatedNumber value={annualUsd} prefix="$" locale="en-US" />
                      </bdi>
                    </p>
                  </div>
                </div>
                <Action to={route(language, 'contact')}>{roi.ctaLabel}</Action>
              </div>
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </section>
  )
}
