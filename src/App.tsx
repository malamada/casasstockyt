import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Breadcrumb from './components/Breadcrumb'
import DataProviders from './components/DataProviders'
import AnalysisTools from './components/AnalysisTools'
import MarketInsights from './components/MarketInsights'

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <div className="container">
          <Breadcrumb />
          <DataProviders />
          <AnalysisTools />
          <MarketInsights />
        </div>
      </main>
    </div>
  )
}

export default App