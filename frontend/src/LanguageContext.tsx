
import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'

export type Language = 'en' | 'ja'

const translations = {
  en: {
    dashboard: 'Dashboard',
    adSimulator: 'Ad Simulator',
    reports: 'Reports',
    settings: 'Settings',
    workspace: 'WORKSPACE',
    administrator: 'Administrator',
    marketingTeam: 'Marketing Team',

    advertisingSimulator: 'Advertising Simulator',
    simulatorDescription: 'Plan your advertising budget and estimate campaign performance.',
    engineReady: 'Simulation Engine Ready',
    campaignParameters: 'Campaign Parameters',
    campaignDescription: 'Enter your campaign assumptions below.',
    clearAll: 'Clear All',
    businessCategory: 'Business Category',
    selectBusinessType: 'Select the business type for your campaign.',
    automobile: 'Automobile',
    flower: 'Flower',
    fashion: 'Fashion',
    food: 'Food & Restaurant',
    electronics: 'Electronics',
    other: 'Other',
    monthlyBudget: 'Monthly Ad Budget',
    costPerClick: 'Cost Per Click',
    conversionRate: 'Conversion Rate',
    sellingPrice: 'Selling Price',
    productCostRate: 'Product Cost Rate',
    productPriceDescription: 'Price per product',
    estimateNotice: 'All values are estimates.',
    calculating: 'Calculating...',
    runSimulation: 'Run Simulation',
    performanceOverview: 'Performance Overview',
    calculationComplete: 'Calculation complete',
    noResults: 'No simulation results yet',
    enterParameters: 'Enter your campaign parameters and run the simulation to see results.',
    loadingComparison: 'Loading scenario comparison...',

    marketingOverview: 'MARKETING OVERVIEW',
    trackPerformance: 'Track your advertising performance and campaign insights.',
    newSimulation: 'New Simulation',
    adBudget: 'Ad Budget',
    estimatedRevenue: 'Estimated Revenue',
    estimatedProfit: 'Estimated Profit',
    acquisitionCost: 'Cost Per Acquisition',
    advertisingInvestment: 'Advertising investment',
    expectedRevenue: 'Expected sales revenue',
    profitAfterAdvertising: 'Profit after advertising',
    costPerConversion: 'Cost per conversion',
    campaignPerformance: 'Campaign Performance',
    latestResults: 'Latest simulation results.',
    latestResult: 'Latest Result',
    performanceMetrics: 'Performance Metrics',
    additionalIndicators: 'Additional campaign indicators.',
    conversions: 'Conversions',
    clicks: 'Clicks',
    noSimulationData: 'No simulation data yet',
    runToSeeInsights: 'Run an advertising simulation to see your campaign performance and marketing insights here.',
    startSimulation: 'Start Simulation',

    cpaHeatmap: 'CPA Heatmap',
    currentCpa: 'Current CPA',
    lowerCpa: 'Lower CPA',
    similarCpa: 'Similar CPA',
    higherCpa: 'Higher CPA',
    cvrCpc: 'CVR ↓ / CPC →',
    current: 'Current',
    heatmapExplanation: 'See how CPC and conversion rate changes affect your cost per acquisition.',
    highlightedCell: 'The highlighted cell represents your current CPC and CVR. Colors compare each result with the current CPA.',
    monthlyBudgetLabel: 'Monthly budget',

    goalSeek: 'Goal Seek',
    goalSeekDescription: 'Calculate the advertising budget required to reach your target profit.',
    targetProfit: 'Target Profit',
    calculateBudget: 'Calculate Required Budget',
    requiredBudget: 'Required Budget',
    profitRate: 'Profit Rate',
    targetCannotBeReached: 'Target profit cannot be achieved with these parameters.',

    monteCarlo: 'Monte Carlo Simulation',
    monteCarloDescription: 'Analyze 1,000 possible campaign outcomes with CPC and CVR variation.',
    simulating: 'Simulating...',
    runMonteCarlo: 'Run Monte Carlo',
    simulations: '1,000 simulations',
    cpcVariation: 'CPC variation: ±20%',
    cvrVariation: 'CVR variation: ±20%',
    readyToAnalyze: 'Ready to analyze campaign uncertainty',
    analyzeDescription: 'Run the simulation to explore possible profit, CPA and revenue outcomes.',
    simulationResults: 'Simulation Results',
    runsCompleted: 'runs completed',
    profitAfterAds: 'Profit after Ads',
    lowerOutcome: 'P10 represents a lower outcome, P50 the median outcome, and P90 a higher outcome. These are simulated estimates, not guarantees.',

    scenarioComparison: 'Scenario Comparison',
    scenario: 'Scenario',
    scenarioDescription: 'Compare 2–3 advertising campaign plans and find the most profitable option.',
    option: 'OPTION',
    remove: 'Remove',
    addScenario: 'Add Scenario',
    comparing: 'Comparing...',
    compareScenarios: 'Compare Scenarios',
    comparisonResults: 'Comparison Results',
    bestOption: 'Best option by profit after ads:',
    unprofitable: '(all options may still be unprofitable).',
    highestProfit: '(highest profit among compared options).',
    metric: 'Metric',
    revenue: 'Revenue',
    productCost: 'Product Cost',
    revenueComparison: 'Revenue Comparison',
    revenueChartDescription: 'Total sales revenue generated by each campaign.',
    profitComparison: 'Profit Comparison',
    profitChartDescription: 'Profit remaining after product costs and advertising expenses.',
    roasComparison: 'ROAS Comparison',
    roasChartDescription: 'Revenue earned for every ¥100 spent on advertising.',
    roiComparison: 'ROI Comparison',
    roiChartDescription: 'Return on investment after advertising and product costs.',
    monthlyBudgetField: 'Monthly Budget (JPY)',
    cpcField: 'Cost Per Click (JPY)',
    cvrField: 'Conversion Rate (%)',
    sellingPriceField: 'Selling Price (JPY)',
    productCostRateField: 'Product Cost Rate (%)',

    campaignReport: 'Campaign Report',
    latestSimulation: 'Latest advertising simulation results.',
    exportPdf: 'Export PDF',

    profile: 'Profile',
    manageAccount: 'Manage your account settings.',
    appearance: 'Appearance',
    customizeAppearance: 'Customize your workspace appearance.',
    language: 'Language',
    notifications: 'Notifications',
    manageNotifications: 'Manage notification preferences.',
    closeSettings: 'Close settings',

    footer: 'Ad Performance Simulator',
    version: 'Version 0.1.0',
    errorCalculation: 'Calculation failed',
    somethingWrong: 'Something went wrong',
    comparisonFailed: 'Comparison failed',
    monteCarloFailed: 'Monte Carlo simulation failed',
    serverError: 'Unable to connect to the server. Please try again.',
  },

  ja: {
    dashboard: 'ダッシュボード',
    adSimulator: '広告シミュレーター',
    reports: 'レポート',
    settings: '設定',
    workspace: 'ワークスペース',
    administrator: '管理者',
    marketingTeam: 'マーケティングチーム',

    advertisingSimulator: '広告シミュレーター',
    simulatorDescription: '広告予算を計画し、広告キャンペーンの成果を予測します。',
    engineReady: 'シミュレーションエンジン稼働中',
    campaignParameters: 'キャンペーン設定',
    campaignDescription: '以下にキャンペーンの想定値を入力してください。',
    clearAll: 'すべてクリア',
    businessCategory: '業種',
    selectBusinessType: 'キャンペーンの業種を選択してください。',
    automobile: '自動車',
    flower: '花・フラワー',
    fashion: 'ファッション',
    food: '飲食',
    electronics: '電子機器',
    other: 'その他',
    monthlyBudget: '月間広告予算',
    costPerClick: 'クリック単価',
    conversionRate: 'コンバージョン率',
    sellingPrice: '販売価格',
    productCostRate: '商品原価率',
    productPriceDescription: '商品1点あたりの販売価格',
    estimateNotice: 'すべて推定値です。',
    calculating: '計算中...',
    runSimulation: 'シミュレーションを実行',
    performanceOverview: '広告成果の概要',
    calculationComplete: '計算完了',
    noResults: 'シミュレーション結果はまだありません',
    enterParameters: 'キャンペーン設定を入力し、シミュレーションを実行してください。',
    loadingComparison: 'シナリオ比較を読み込み中...',

    marketingOverview: 'マーケティング概要',
    trackPerformance: '広告の成果とキャンペーンの状況を確認できます。',
    newSimulation: '新しいシミュレーション',
    adBudget: '広告予算',
    estimatedRevenue: '予測売上',
    estimatedProfit: '予測利益',
    acquisitionCost: '顧客獲得単価',
    advertisingInvestment: '広告投資額',
    expectedRevenue: '予測売上高',
    profitAfterAdvertising: '広告費差引後の利益',
    costPerConversion: 'コンバージョン1件あたりの費用',
    campaignPerformance: 'キャンペーン成果',
    latestResults: '最新のシミュレーション結果',
    latestResult: '最新の結果',
    performanceMetrics: '成果指標',
    additionalIndicators: 'その他のキャンペーン指標',
    conversions: 'コンバージョン数',
    clicks: 'クリック数',
    noSimulationData: 'シミュレーションデータがありません',
    runToSeeInsights: 'シミュレーションを実行すると、広告成果やマーケティング指標がここに表示されます。',
    startSimulation: 'シミュレーションを開始',

    cpaHeatmap: 'CPAヒートマップ',
    currentCpa: '現在のCPA',
    lowerCpa: 'CPAが低い',
    similarCpa: 'CPAが同程度',
    higherCpa: 'CPAが高い',
    cvrCpc: 'CVR ↓ / CPC →',
    current: '現在',
    heatmapExplanation: 'CPCとコンバージョン率の変化が顧客獲得単価に与える影響を確認できます。',
    highlightedCell: '色付きのセルは現在のCPCとCVRを示しています。色は現在のCPAとの比較を表します。',
    monthlyBudgetLabel: '月間予算',

    goalSeek: '目標利益シミュレーション',
    goalSeekDescription: '目標利益を達成するために必要な広告予算を計算します。',
    targetProfit: '目標利益',
    calculateBudget: '必要予算を計算',
    requiredBudget: '必要な広告予算',
    profitRate: '利益率',
    targetCannotBeReached: 'この条件では目標利益を達成できません。',

    monteCarlo: 'モンテカルロ・シミュレーション',
    monteCarloDescription: 'CPCとCVRの変動を考慮し、1,000通りのキャンペーン結果を分析します。',
    simulating: 'シミュレーション中...',
    runMonteCarlo: 'モンテカルロ分析を実行',
    simulations: 'シミュレーション回数：1,000回',
    cpcVariation: 'CPC変動幅：±20%',
    cvrVariation: 'CVR変動幅：±20%',
    readyToAnalyze: 'キャンペーンの不確実性を分析できます',
    analyzeDescription: 'シミュレーションを実行して、利益・CPA・売上の予測範囲を確認してください。',
    simulationResults: 'シミュレーション結果',
    runsCompleted: '回完了',
    profitAfterAds: '広告費差引後の利益',
    lowerOutcome: 'P10は低い結果、P50は中央値、P90は高い結果を示します。これらは推定値であり、実際の成果を保証するものではありません。',

    scenarioComparison: 'シナリオ比較',
    scenario: 'シナリオ',
    scenarioDescription: '2～3種類の広告プランを比較し、最も利益が見込める選択肢を確認します。',
    option: '選択肢',
    remove: '削除',
    addScenario: 'シナリオを追加',
    comparing: '比較中...',
    compareScenarios: 'シナリオを比較',
    comparisonResults: '比較結果',
    bestOption: '広告費差引後の利益が最も高いプラン：',
    unprofitable: '（すべてのプランで赤字となる可能性があります。）',
    highestProfit: '（比較したプランの中で最も高い利益です。）',
    metric: '指標',
    revenue: '売上',
    productCost: '商品原価',
    revenueComparison: '売上比較',
    revenueChartDescription: '各キャンペーンで見込まれる売上の合計です。',
    profitComparison: '利益比較',
    profitChartDescription: '商品原価と広告費を差し引いた後の利益です。',
    roasComparison: 'ROAS比較',
    roasChartDescription: '広告費100円あたりの売上を示します。',
    roiComparison: 'ROI比較',
    roiChartDescription: '広告費と商品原価を考慮した投資利益率です。',
    monthlyBudgetField: '月間予算（円）',
    cpcField: 'クリック単価（円）',
    cvrField: 'コンバージョン率（%）',
    sellingPriceField: '販売価格（円）',
    productCostRateField: '商品原価率（%）',

    campaignReport: 'キャンペーンレポート',
    latestSimulation: '最新の広告シミュレーション結果',
    exportPdf: 'PDFを出力',

    profile: 'プロフィール',
    manageAccount: 'アカウント設定を管理します。',
    appearance: '外観',
    customizeAppearance: 'ワークスペースの表示をカスタマイズします。',
    language: '言語',
    notifications: '通知',
    manageNotifications: '通知設定を管理します。',
    closeSettings: '設定を閉じる',

    footer: '広告成果シミュレーター',
    version: 'バージョン 0.1.0',
    errorCalculation: '計算に失敗しました',
    somethingWrong: '問題が発生しました',
    comparisonFailed: '比較に失敗しました',
    monteCarloFailed: 'モンテカルロ・シミュレーションに失敗しました',
    serverError: 'サーバーに接続できません。もう一度お試しください。',
  },
} as const

type TranslationKey = keyof typeof translations.en

type LanguageContextType = {
  language: Language
  setLanguage: (language: Language) => void
  t: (key: TranslationKey) => string
}

const LanguageContext = createContext<LanguageContextType | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('marketing-language')
    return saved === 'ja' ? 'ja' : 'en'
  })

  const setLanguage = (nextLanguage: Language) => {
    localStorage.setItem('marketing-language', nextLanguage)
    setLanguageState(nextLanguage)
  }

  const t = (key: TranslationKey) => translations[language][key]

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)

  if (!context) {
    throw new Error('useLanguage must be used inside LanguageProvider')
  }

  return context
}
