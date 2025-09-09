import React from 'react'
import '../styles/Hero.css'

const Hero: React.FC = () => {
  return (
    <section className="hero">
      <div className="container">
        <h1 className="hero-title">Market Analysis & Research</h1>
        <p className="hero-subtitle">
          Comprehensive quarterly data, insights, and analytical tools for informed investment decisions
        </p>
      </div>
    </section>
  )
}

export default Hero