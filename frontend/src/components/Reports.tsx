
import { useLanguage } from '../LanguageContext'
import styles from './Reports.module.css'

type ReportsProps = {
  result: {
    inputs: {
      businessCategory: string
      budget: number
    }
    results: {
      clicks: number
      conversions: number
      cpa: number
      revenue: number
      productCost: number
      grossProfit: number
      roas: number
      roi: number
    }
  }
}

function Reports({ result }: ReportsProps) {
  const { inputs, results } = result
  const { t } = useLanguage()

  const yen = (value: number) =>
    `¥${Math.round(value).toLocaleString('ja-JP')}`

  const categoryLabels: Record<string, string> = {
    automobile: t('automobile'),
    flower: t('flower'),
    fashion: t('fashion'),
    food: t('food'),
    electronics: t('electronics'),
    other: t('other'),
  }

  const metrics = [
    { label: t('adBudget'), value: yen(inputs.budget) },
    { label: t('clicks'), value: results.clicks.toLocaleString() },
    { label: t('conversions'), value: results.conversions.toLocaleString() },
    { label: 'CPA', value: yen(results.cpa) },
    { label: t('revenue'), value: yen(results.revenue) },
    { label: t('productCost'), value: yen(results.productCost) },
    { label: t('profitAfterAds'), value: yen(results.grossProfit) },
    { label: 'ROAS', value: `${results.roas}%` },
    { label: 'ROI', value: `${results.roi}%` },
  ]

  return (
    <main className={styles.reports}>
      <header className={styles.header}>
        <div>
          <h1>{t('campaignReport')}</h1>
          <p>{t('latestSimulation')}</p>
          <p>
            {t('businessCategory')}: {
              categoryLabels[inputs.businessCategory] ??
              inputs.businessCategory
            }
          </p>
        </div>

        <button
          className={styles.exportButton}
          type="button"
          onClick={() => window.print()}
        >
          {t('exportPdf')}
        </button>
      </header>

      <section className={styles.metrics}>
        {metrics.map((metric) => (
          <article className={styles.metricCard} key={metric.label}>
            <span>{metric.label}</span>
            <strong>{metric.value}</strong>
          </article>
        ))}
      </section>
    </main>
  )
}

export default Reports
