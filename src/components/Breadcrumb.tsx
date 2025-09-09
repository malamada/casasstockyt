import React from 'react'
import '../styles/Breadcrumb.css'

const Breadcrumb: React.FC = () => {
  return (
    <div className="breadcrumb">
      <a href="#home">Home</a> / <strong>Analysis</strong>
    </div>
  )
}

export default Breadcrumb