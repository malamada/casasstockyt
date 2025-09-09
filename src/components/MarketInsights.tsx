import React from 'react'
import '../styles/MarketInsights.css'

interface Insight {
  id: string
  icon: string
  title: string
  content: string
}

const MarketInsights: React.FC = () => {
  const insights: Insight[] = [
    {
      id: 'banking',
      icon: '🏦',
      title: 'Banking Sector Outlook',
      content: 'Q3 2025 shows strong banking performance with increased lending activity and improved credit quality. Net interest margins remain stable despite competitive pressures.'
    },
    {
      id: 'infrastructure',
      icon: '🏗️',
      title: 'Infrastructure Growth',
      content: 'Government infrastructure spending drives construction sector growth. Major projects in renewable energy and transportation create long-term investment opportunities.'
    },
    {
      id: 'esg',
      icon: '🌱',
      title: 'ESG Integration',
      content: 'Increasing focus on Environmental, Social, and Governance factors. Companies with strong ESG profiles showing premium valuations and better access to capital.'
    },
    {
      id: 'exports',
      icon: '🌍',
      title: 'Export Markets',
      content: 'Morocco\'s strategic position benefits export-oriented companies. Trade agreements with EU and Africa create competitive advantages for listed exporters.'
    }
  ]

  const handleInsightClick = (insight: Insight) => {
    alert(`View full ${insight.title} report\n\nThis would open a detailed analysis page with:\n• Comprehensive sector analysis\n• Data charts and graphs\n• Expert commentary\n• Investment recommendations`)
  }

  return (
    <div className="market-insights">
      <h2 className="section-title">💡 Market Insights</h2>
      <div className="insights-grid">
        {insights.map((insight) => (
          <div
            key={insight.id}
            className="insight-card"
            onClick={() => handleInsightClick(insight)}
          >
            <div className="insight-header">
              <div className="insight-icon">{insight.icon}</div>
              <div className="insight-title">{insight.title}</div>
            </div>
            <div className="insight-content">
              {insight.content}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MarketInsights