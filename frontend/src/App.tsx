import { lazy, Suspense, useEffect, useState } from 'react'
import { useLanguage } from './LanguageContext'
import CPAHeatmap from './components/CPAHeatmap'

const ScenarioComparison = lazy(
  () => import('./components/ScenarioComparison'),
)

const MonteCarloSimulation = lazy(
  () => import('./components/MonteCarloSimulation'),
)
import styles from './App.module.css'
import GoalSeek from './components/GoalSeek'
import Dashboard from './components/Dashboard'
import Reports from './components/Reports'

type Inputs = {
  budget: string
  cpc: string
  cvr: string
  sellingPrice: string
  productCostRate: string
}

type Results = {
  clicks: number
  conversions: number
  cpa: number
  revenue: number
  productCost: number
  grossProfit: number
  roas: number
  roi: number
}

type ApiResponse = {
  inputs: { [K in keyof Inputs]: number } & {
    businessCategory: string
  }
  results: Results
}

const initialInputs: Inputs = {
  budget: '100000',
  cpc: '100',
  cvr: '2',
  sellingPrice: '10000',
  productCostRate: '40',
}

const yen = (value: number) =>
  `¥${Math.round(value).toLocaleString('ja-JP')}`

function App() {
  const { language, setLanguage, t } = useLanguage()
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [activePage, setActivePage] = useState<
    'dashboard' | 'simulator' | 'reports'
    >('simulator')
  const [inputs, setInputs] = useState<Inputs>(() => {
      try {
        const saved = localStorage.getItem('marketing-simulator-inputs')
        return saved ? { ...initialInputs, ...JSON.parse(saved) } : initialInputs
      } catch {
        return initialInputs
      }
    })
  const [businessCategory, setBusinessCategory] = useState(() => {
    return localStorage.getItem('marketing-business-category') || 'automobile'
  })
  const [result, setResult] = useState<ApiResponse | null>(() => {
      try {
        const saved = localStorage.getItem('marketing-simulator-result')
        return saved ? (JSON.parse(saved) as ApiResponse) : null
      } catch {
        return null
      }
    })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
  localStorage.setItem(
    'marketing-simulator-inputs',
    JSON.stringify(inputs)
  )
}, [inputs])

useEffect(() => {
  if (result) {
    localStorage.setItem(
      'marketing-simulator-result',
      JSON.stringify(result)
    )
  } else {
    localStorage.removeItem('marketing-simulator-result')
  }
}, [result])

    const updateBusinessCategory = (category: string) => {
    setBusinessCategory(category)
    localStorage.setItem('marketing-business-category', category)
  }

  const handleClearAll = () => {
    const confirmed = window.confirm(
      'Are you sure you want to clear all data? This action cannot be undone.'
    )

    if (!confirmed) return

    setInputs(initialInputs)
    setBusinessCategory('automobile')
    setResult(null)
    setError('')

    localStorage.removeItem('marketing-simulator-inputs')
    localStorage.removeItem('marketing-simulator-result')
    localStorage.removeItem('marketing-business-category')
  }

  const updateInput = (name: keyof Inputs, value: string) => {
    const normalizedValue = value.replace(/^0+(?=\d)/, '')
    setInputs((current) => ({ ...current, [name]: normalizedValue }))
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setLoading(true)
    setError('')

    
    try {
      const response = await fetch('/api/simulation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          businessCategory,
          budget: Number(inputs.budget),
          cpc: Number(inputs.cpc),
          cvr: Number(inputs.cvr),
          sellingPrice: Number(inputs.sellingPrice),
          productCostRate: Number(inputs.productCostRate),
        }),
      })

      const responseText = await response.text()
      let data: ApiResponse

      try {
        data = responseText ? JSON.parse(responseText) : {}
      } catch {
        throw new Error(
          'The server returned an invalid response. Please try again.',
        )
      }

      
        if (!response.ok) {

          if (response.status >= 500) {
            throw new Error(
              'Unable to connect to the server. Please try again.',
            )
          }

          const errorData = data as ApiResponse & {
            message?: string | string[]
          }

          throw new Error(
            Array.isArray(errorData.message)
              ? errorData.message.join(', ')
              : errorData.message ||
                'The server could not process your request. Please try again.',
          )
        }


      setResult(data)

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
      
    } finally {
      setLoading(false)
    }
  }

  const metrics = result
    ? [
        { label: 'Clicks', value: result.results.clicks.toLocaleString(), note: 'Estimated traffic' },
        { label: 'Conversions', value: result.results.conversions.toLocaleString(), note: 'Estimated sales' },
        { label: 'CPA', value: yen(result.results.cpa), note: 'Cost per acquisition' },
        { label: 'Revenue', value: yen(result.results.revenue), note: 'Total sales revenue' },
        { label: 'Product Cost', value: yen(result.results.productCost), note: 'Cost of goods' },
        { label: 'Profit after Ads', value: yen(result.results.grossProfit), note: 'Revenue − product cost − ads' },
        { label: 'ROAS', value: `${result.results.roas}%`, note: 'Return on ad spend' },
        { label: 'ROI', value: `${result.results.roi}%`, note: 'Return on investment' },
      ]
    : []

  return (
    <main className={styles.app}>
      <aside
          className={`${styles.sidebar} ${
            isMobileMenuOpen ? styles.sidebarOpen : ''
          }`}
        >
        <div className={styles.brand}>
          <div className={styles.brandIcon}>M</div>

          <span>
            Marketing<span className={styles.brandLight}>Lab</span>
          </span>

          <button
            type="button"
            className={styles.mobileMenuButton}
            onClick={() => setIsMobileMenuOpen(false)}
            aria-label="Close navigation menu"
          >
            ×
          </button>
        </div>

        <div className={styles.navLabel}>WORKSPACE</div>
        <button
            type="button"
            className={`${styles.navItem} ${
              activePage === 'dashboard' ? styles.active : ''
            }`}
            onClick={() => {
              setActivePage('dashboard')
              setIsMobileMenuOpen(false)
            }}
          >
          <span>▦</span> {t('dashboard')}
        </button>

        <button
          type="button"
          className={`${styles.navItem} ${
            activePage === 'simulator' ? styles.active : ''
          }`}
          onClick={() => {
            setActivePage('simulator')
            setIsMobileMenuOpen(false)
          }}
        >
          <span>◈</span> {t('adSimulator')}
        </button>

        <button
          type="button"
          className={`${styles.navItem} ${
            activePage === 'reports' ? styles.active : ''
          }`}
          onClick={() => {
            setActivePage('reports')
            setIsMobileMenuOpen(false)
          }}
        >
          <span>▤</span> {t('reports')}
        </button>
                  <button
          type="button"
          className={styles.navItem}
          onClick={() => {
            setIsSettingsOpen(true)
            setIsMobileMenuOpen(false)
          }}
        >
          <span>⚙</span> {t('settings')}
        </button>
        <div className={styles.sidebarBottom}>
          <div className={styles.avatar}>A</div>
          <div>
            <strong>Administrator</strong>
            <small>Marketing Team</small>
          </div>
        </div>
      </aside>
      {isMobileMenuOpen && (
        <button
          type="button"
          className={styles.mobileMenuBackdrop}
          onClick={() => setIsMobileMenuOpen(false)}
          aria-label="Close navigation menu"
        />
      )}

      <section className={styles.main}>
      <button
        type="button"
        className={styles.mobileMenuToggle}
        onClick={() => setIsMobileMenuOpen(true)}
        aria-label="Open navigation menu"
      >
        ☰
      </button>
        {activePage === 'dashboard' ? (
          <Dashboard result={result}onOpenSimulator={() => setActivePage('simulator')}/>
        ) : activePage === 'reports' ? (
  result ? (
    <Reports result={result} />
            ) : (
              <div>
                <h1>Reports</h1>
                <p>No simulation results available.</p>
                <button onClick={() => setActivePage('simulator')}>
                  Go to Ad Simulator
                </button>
              </div>
            )
          ) : (
          <>
        <header className={styles.header}>
          <div>
            <div className={styles.breadcrumb}>Workspace / Ad Simulator</div>
            <h1>Advertising Simulator</h1>
            <p>Plan your advertising budget and estimate campaign performance.</p>
          </div>
          <div className={styles.headerActions}>
          <div className={styles.status}>
            <span className={styles.statusDot}></span>
            Simulation Engine Ready
          </div>

          
        </div>
        </header>

        <form onSubmit={handleSubmit}>
          <section className={styles.panel}>
            <div className={styles.panelHeader}>
              <div>
                <h2>Campaign Parameters</h2>
                <p>Enter your campaign assumptions below.</p>
              </div>
              <div className={styles.panelActions}>
              <span className={styles.step}>01 / INPUT</span>

              <button
                type="button"
                className={styles.clearButton}
                onClick={handleClearAll}
              >
                Clear All
              </button>
            </div>
            </div>

            <div className={styles.categoryField}>
              <label className={styles.field}>
                <span>Business Category</span>
                <select
                  value={businessCategory}
                  onChange={(e) => updateBusinessCategory(e.target.value)}
                >
                  <option value="automobile">Automobile</option>
                  <option value="flower">Flower</option>
                  <option value="fashion">Fashion</option>
                  <option value="food">Food & Restaurant</option>
                  <option value="electronics">Electronics</option>
                  <option value="other">Other</option>
                </select>
                <small>Select the business type for your campaign.</small>
              </label>
            </div>

            <div className={styles.formGrid}>
              <label className={styles.field}>
                <span>Monthly Ad Budget <small>(JPY)</small></span>
                <input
                  type="number"
                  min="100000"
                  max="5000000"
                  step="10000"
                  value={inputs.budget}
                  onChange={(e) => updateInput('budget', e.target.value)}
                  required
                />
                <small>¥100,000 – ¥5,000,000</small>
              </label>

              <label className={styles.field}>
                <span>Cost Per Click <small>(JPY)</small></span>
                <input
                  type="number"
                  min="10"
                  max="1000"
                  value={inputs.cpc}
                  onChange={(e) => updateInput('cpc', e.target.value)}
                  required
                />
                <small>¥10 – ¥1,000</small>
              </label>

              <label className={styles.field}>
                <span>Conversion Rate <small>(%)</small></span>
                <input
                  type="number"
                  min="0.1"
                  max="10"
                  step="0.1"
                  value={inputs.cvr}
                  onChange={(e) => updateInput('cvr', e.target.value)}
                  required
                />
                <small>0.1% – 10%</small>
              </label>

              <label className={styles.field}>
                <span>Selling Price <small>(JPY)</small></span>
                <input
                  type="number"
                  min="1"
                  value={inputs.sellingPrice}
                  onChange={(e) => updateInput('sellingPrice', e.target.value)}
                  required
                />
                <small>Price per product</small>
              </label>

              <label className={styles.field}>
                <span>Product Cost Rate <small>(%)</small></span>
                <input
                  type="number"
                  min="0"
                  max="100"
                  step="1"
                  value={inputs.productCostRate}
                  onChange={(e) => updateInput('productCostRate', e.target.value)}
                  required
                />
                <small>0% – 100% of revenue</small>
              </label>
            </div>

            <div className={styles.formFooter}>
              <span>All values are estimates.</span>
              <button type="submit" disabled={loading}>
                {loading ? 'Calculating...' : 'Run Simulation →'}
              </button>
            </div>
          </section>
        </form>

        {error && <div className={styles.error}>⚠ {error}</div>}

        <section className={styles.results}>
          <div className={styles.resultsHeader}>
            <div>
              <span className={styles.step}>02 / RESULTS</span>
              <h2>Performance Overview</h2>
              <p>Your estimated campaign performance.</p>
            </div>
            {result && <span className={styles.completed}>✓ Calculation complete</span>}
          </div>

          {result ? (
            <div className={styles.metrics}>
              {metrics.map((metric) => (
                <article className={styles.metricCard} key={metric.label}>
                  <span>{metric.label}</span>
                  <strong>{metric.value}</strong>
                  <small>{metric.note}</small>
                </article>
              ))}
            </div>
          ) : (
            <div className={styles.empty}>
              <div className={styles.emptyIcon}>◈</div>
              <strong>No simulation results yet</strong>
              <p>Enter your campaign parameters and run the simulation to see results.</p>
            </div>
          )}
        </section>
        {Number(inputs.cpc) >= 10 &&
          Number(inputs.cpc) <= 1000 &&
          Number(inputs.cvr) >= 0.1 &&
          Number(inputs.cvr) <= 10 &&
          Number(inputs.budget) >= 100000 &&
          Number(inputs.budget) <= 5000000 && (
            <CPAHeatmap
              businessCategory={businessCategory}
              budget={Number(inputs.budget)}
              cpc={Number(inputs.cpc)}
              cvr={Number(inputs.cvr)}
            />
          )}
          {Number(inputs.cpc) >= 10 &&
          Number(inputs.cpc) <= 1000 &&
          Number(inputs.cvr) >= 0.1 &&
          Number(inputs.cvr) <= 10 &&
          Number(inputs.budget) >= 100000 &&
          Number(inputs.budget) <= 5000000 &&
          Number(inputs.sellingPrice) >= 1 &&
          Number(inputs.productCostRate) >= 0 &&
          Number(inputs.productCostRate) <= 100 && (
            <Suspense fallback={<p>Loading simulation...</p>}>
              <MonteCarloSimulation
                businessCategory={businessCategory}
                budget={Number(inputs.budget)}
                cpc={Number(inputs.cpc)}
                cvr={Number(inputs.cvr)}
                sellingPrice={Number(inputs.sellingPrice)}
                productCostRate={Number(inputs.productCostRate)}
              />
            </Suspense>
          )}

          <GoalSeek
            businessCategory={businessCategory}
              cpc={Number(inputs.cpc)}
              cvr={Number(inputs.cvr)}
              sellingPrice={Number(inputs.sellingPrice)}
              productCostRate={Number(inputs.productCostRate)}
            />

          <Suspense fallback={<p>Loading scenario comparison...</p>}>
            <ScenarioComparison businessCategory={businessCategory} />
          </Suspense>
        <footer className={styles.footer}>
          MarketingLab <span>•</span> Ad Performance Simulator
          <span className={styles.version}>Version 0.1.0</span>
        </footer>
  </>
)}
      </section>

        {isSettingsOpen && (
          <>
            <button
              type="button"
              className={styles.drawerBackdrop}
              onClick={() => setIsSettingsOpen(false)}
              aria-label="Close settings"
            />

            <aside
              className={styles.settingsDrawer}
              role="dialog"
              aria-modal="true"
              aria-labelledby="settings-title"
            >
              <div className={styles.drawerHeader}>
                <h2 id="settings-title">Settings</h2>

                <button
                  type="button"
                  className={styles.closeButton}
                  onClick={() => setIsSettingsOpen(false)}
                  aria-label="Close settings"
                >
                  ×
                </button>
              </div>

              <div className={styles.drawerContent}>
                <section>
                  <h3>Profile</h3>
                  <p>Manage your account settings.</p>
                </section>

                <section>
                  <h3>Appearance</h3>
                  <p>Customize your workspace appearance.</p>
                </section>

                <section>
                  <h3>{t('language')}</h3>
                  <select
                    value={language}
                    onChange={(event) => setLanguage(event.target.value as 'en' | 'ja')}
                  >
                    <option value="en">English</option>
                    <option value="ja">日本語</option>
                  </select>
                </section>

                <section>
                  <h3>Notifications</h3>
                  <p>Manage notification preferences.</p>
                </section>
              </div>
            </aside>
          </>
        )}

    </main>
  )
}

export default App
