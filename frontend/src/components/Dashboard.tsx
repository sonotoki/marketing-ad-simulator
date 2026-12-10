
import styles from './Dashboard.module.css'
import { useLanguage } from '../LanguageContext'

type DashboardResult = {
  inputs: {
    budget: number
  }
  results: {
    clicks: number
    conversions: number
    cpa: number
    revenue: number
    grossProfit: number
    roas: number
    roi: number
  }
}

type DashboardProps = {
  result: DashboardResult | null
  onOpenSimulator: () => void
}

const yen = (value: number) =>
  `¥${Math.round(value).toLocaleString('ja-JP')}`

export default function Dashboard({
  result,
  onOpenSimulator,
}: DashboardProps) {
  const { t } = useLanguage()
    const metrics = result
    ? [
        {
          title: t('adBudget'),
          value: yen(result.inputs.budget),
          description: t('advertisingInvestment'),
        },
        {
          title: t('estimatedRevenue'),
          value: yen(result.results.revenue),
          description: t('expectedRevenue'),
        },
        {
          title: t('estimatedProfit'),
          value: yen(result.results.grossProfit),
          description: t('profitAfterAdvertising'),
        },
        {
          title: t('acquisitionCost'),
          value: yen(result.results.cpa),
          description: t('costPerConversion'),
        },
      ]
    : []

    const chartValues = result
    ? [
        { label: t('adBudget'), value: result.inputs.budget },
        { label: t('revenue'), value: result.results.revenue },
        { label: t('profitAfterAdvertising'), value: result.results.grossProfit },
      ]
    : []

  const maxValue = Math.max(
    ...chartValues.map((item) => item.value),
    1,
  )

  return (
    <section className={styles.container}>
      <header className={styles.header}>
        <div>
          <span className={styles.label}>
            {t('marketingOverview')}
          </span>
          <h1>{t('dashboard')}</h1>
          <p>
            {t('trackPerformance')}
          </p>
        </div>

        <button onClick={onOpenSimulator}>
          + {t('newSimulation')}
        </button>
      </header>

      {result ? (
        <>
          <div className={styles.cards}>
            {metrics.map((metric) => (
              <article className={styles.card} key={metric.title}>
                <span>{metric.title}</span>
                <strong>{metric.value}</strong>
                <small>{metric.description}</small>
              </article>
            ))}
          </div>

          <div className={styles.contentGrid}>
            <section className={styles.panel}>
              <div className={styles.panelHeader}>
                <div>
                  <h2>{t('campaignPerformance')}</h2>
                  <p>{t('latestResults')}</p>
                </div>
                <span className={styles.status}>{t('latestResult')}</span>
              </div>

              <div style={{ padding: '28px 0' }}>
                {chartValues.map((item) => (
                  <div
                    key={item.label}
                    style={{ marginBottom: 24 }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        marginBottom: 8,
                        fontSize: 13,
                      }}
                    >
                      <strong>{item.label}</strong>
                      <span>{yen(item.value)}</span>
                    </div>

                    <div
                      style={{
                        height: 12,
                        background: '#edf2f7',
                        borderRadius: 8,
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          height: '100%',
                          width: `${(item.value / maxValue) * 100}%`,
                          background: '#3985c8',
                          borderRadius: 8,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className={styles.panel}>
              <h2>{t('performanceMetrics')}</h2>
              <p>{t('additionalIndicators')}</p>

              <div className={styles.toolInfo}>
                <strong>ROAS</strong>
                <p>{result.results.roas.toFixed(1)}%</p>
              </div>

              <div className={styles.toolInfo}>
                <strong>ROI</strong>
                <p>{result.results.roi.toFixed(1)}%</p>
              </div>

              <div className={styles.toolInfo}>
                <strong>Conversions</strong>
                <p>
                  {result.results.conversions.toLocaleString('ja-JP')}
                </p>
              </div>

              <div className={styles.toolInfo}>
                <strong>Clicks</strong>
                <p>
                  {result.results.clicks.toLocaleString('ja-JP')}
                </p>
              </div>
            </section>
          </div>
        </>
      ) : (
        <section className={styles.panel}>
          <div className={styles.emptyState}>
            <div className={styles.chartIcon}>↗</div>
            <h3>{t('noSimulationData')}</h3>
            <p>
              {t('runToSeeInsights')}
            </p>
            <button onClick={onOpenSimulator}>
              {t('startSimulation')} →
            </button>
          </div>
        </section>
      )}
    </section>
  )
}
