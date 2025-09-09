import React, { useState } from 'react'
import '../styles/DataProviders.css'

interface Provider {
  id: string
  icon: string
  name: string
  description: string
  stats: string[]
  services: string[]
}

interface Quarter {
  id: string
  label: string
  period: string
  status: string
  badgeClass: string
}

const DataProviders: React.FC = () => {
  const [activeQuarter, setActiveQuarter] = useState('q3')

  const providers: Provider[] = [
    {
      id: 'cse',
      icon: '🏢',
      name: 'Casablanca Stock Exchange (CSE)',
      description: 'Official quarterly reports, financial statements, and market data directly from the exchange.',
      stats: ['Q3 2025', 'Updated Weekly'],
      services: ['Earnings Reports', 'Market Analytics', 'Trading Volume']
    },
    {
      id: 'ammc',
      icon: '📊',
      name: 'AMMC (Autorité Marocaine du Marché des Capitaux)',
      description: 'Regulatory data, compliance reports, and quarterly market supervision insights.',
      stats: ['Regulatory Data', 'Quarterly Updates'],
      services: ['Compliance Reports', 'Market Oversight', 'Risk Analysis']
    },
    {
      id: 'bank-al-maghrib',
      icon: '🏦',
      name: 'Bank Al-Maghrib',
      description: 'Central bank quarterly bulletins, economic indicators, and monetary policy data.',
      stats: ['Economic Data', 'Policy Updates'],
      services: ['Economic Bulletin', 'Interest Rates', 'Inflation Data']
    },
    {
      id: 'cfg-bank',
      icon: '🌍',
      name: 'CFG Bank Research',
      description: 'Independent quarterly analysis, sector reports, and investment recommendations.',
      stats: ['Q3 Analysis', 'Sector Reports'],
      services: ['Research Reports', 'Stock Ratings', 'Market Outlook']
    },
    {
      id: 'upline',
      icon: '📈',
      name: 'Upline Securities',
      description: 'Quarterly brokerage reports, trading insights, and market performance analysis.',
      stats: ['Trading Data', 'Performance Metrics'],
      services: ['Brokerage Reports', 'Market Trends', 'Investment Advice']
    },
    {
      id: 'bmce',
      icon: '💼',
      name: 'BMCE Capital Research',
      description: 'Comprehensive quarterly equity research, macroeconomic analysis, and sector coverage.',
      stats: ['Equity Research', 'Macro Analysis'],
      services: ['Company Analysis', 'Valuation Models', 'Economic Forecasts']
    }
  ]

  const quarters: Quarter[] = [
    {
      id: 'q1',
      label: 'Q1',
      period: 'March - May',
      status: 'Earnings Season',
      badgeClass: 'q1'
    },
    {
      id: 'q2',
      label: 'Q2',
      period: 'June - August',
      status: 'Mid-Year Reports',
      badgeClass: 'q2'
    },
    {
      id: 'q3',
      label: 'Q3',
      period: 'September - November',
      status: 'Current Quarter',
      badgeClass: 'q3'
    },
    {
      id: 'q4',
      label: 'Q4',
      period: 'December - February',
      status: 'Annual Reports',
      badgeClass: 'q4'
    }
  ]

  const handleProviderClick = (provider: Provider) => {
    alert(`View detailed quarterly reports from ${provider.name}\n\nThis would open the provider's dedicated page with:\n• Latest quarterly reports\n• Historical data\n• Contact information\n• Download links`)
  }

  const handleQuarterClick = (quarterId: string) => {
    setActiveQuarter(quarterId)
  }

  return (
    <div className="data-providers-section">
      <h2 className="section-title">📈 Quarterly Data Providers</h2>
      <div className="providers-grid">
        {providers.map((provider) => (
          <div
            key={provider.id}
            className="provider-card"
            onClick={() => handleProviderClick(provider)}
          >
            <div className="provider-icon">{provider.icon}</div>
            <h3>{provider.name}</h3>
            <p className="provider-description">{provider.description}</p>
            <div className="provider-stats">
              {provider.stats.map((stat, index) => (
                <span key={index} className="stat-badge">{stat}</span>
              ))}
            </div>
            <div className="provider-services">
              {provider.services.map((service, index) => (
                <span key={index} className="service-tag">{service}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="quarterly-schedule">
        <h3>📅 Quarterly Reporting Schedule</h3>
        <div className="schedule-grid">
          {quarters.map((quarter) => (
            <div
              key={quarter.id}
              className={`quarter-item ${activeQuarter === quarter.id ? 'active' : ''}`}
              onClick={() => handleQuarterClick(quarter.id)}
            >
              <div className={`quarter-badge ${quarter.badgeClass}`}>
                {quarter.label}
              </div>
              <div className="quarter-info">
                <strong>{quarter.period}</strong>
                <span>{quarter.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default DataProviders