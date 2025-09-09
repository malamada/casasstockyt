import React from 'react'
import '../styles/Header.css'

const Header: React.FC = () => {
  const handleNavClick = (section: string) => {
    if (section === 'back') {
      window.history.back()
    } else {
      const element = document.getElementById(section)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <header className="header">
      <nav className="nav container">
        <a href="#" className="logo">📈 Casablanca Stock Exchange</a>
        <ul className="nav-links">
          <li><a href="#" onClick={() => handleNavClick('back')}>← Home</a></li>
          <li><a href="#stocks" onClick={() => handleNavClick('stocks')}>Stocks</a></li>
          <li><a href="#news" onClick={() => handleNavClick('news')}>News</a></li>
          <li><a href="#analysis" className="active" onClick={() => handleNavClick('analysis')}>Analysis</a></li>
          <li><a href="#contact" onClick={() => handleNavClick('contact')}>Contact</a></li>
        </ul>
      </nav>
    </header>
  )
}

export default Header