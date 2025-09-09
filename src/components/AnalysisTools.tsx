import React from 'react'
import '../styles/AnalysisTools.css'

interface Tool {
  id: string
  icon: string
  title: string
  description: string
}

const AnalysisTools: React.FC = () => {
  const tools: Tool[] = [
    {
      id: 'technical',
      icon: '📊',
      title: 'Technical Analysis',
      description: 'Advanced charting tools with indicators, trend analysis, and pattern recognition for market timing decisions.'
    },
    {
      id: 'fundamental',
      icon: '📈',
      title: 'Fundamental Analysis',
      description: 'Company valuation models, financial ratio analysis, and earnings forecasting tools for long-term investment strategies.'
    },
    {
      id: 'sector',
      icon: '🎯',
      title: 'Sector Comparison',
      description: 'Cross-sector performance analysis, industry benchmarking, and relative valuation metrics for portfolio diversification.'
    },
    {
      id: 'risk',
      icon: '⚡',
      title: 'Risk Assessment',
      description: 'Portfolio risk analysis, volatility measurements, and stress testing tools for risk management strategies.'
    }
  ]

  const handleToolClick = (tool: Tool) => {
    alert(`Opening ${tool.title} tool...\n\nThis would launch the interactive analysis interface for ${tool.title.toLowerCase()}.`)
  }

  return (
    <div className="analysis-tools">
      <h2 className="section-title">🔧 Analysis Tools</h2>
      <div className="tools-grid">
        {tools.map((tool) => (
          <div
            key={tool.id}
            className="tool-card"
            onClick={() => handleToolClick(tool)}
          >
            <div className="tool-icon">{tool.icon}</div>
            <h4>{tool.title}</h4>
            <p>{tool.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AnalysisTools