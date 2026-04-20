import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [cookies, setCookies] = useState(0)
  const [cookiesPerSecond, setCookiesPerSecond] = useState(0)
  const [upgrades, setUpgrades] = useState([
    { id: 1, name: 'Cursor', cost: 15, cps: 0.1, count: 0 },
    { id: 2, name: 'Grandma', cost: 100, cps: 1, count: 0 },
    { id: 3, name: 'Farm', cost: 1100, cps: 8, count: 0 },
    { id: 4, name: 'Mine', cost: 12000, cps: 47, count: 0 },
    { id: 5, name: 'Factory', cost: 130000, cps: 260, count: 0 },
  ])

  useEffect(() => {
    const interval = setInterval(() => {
      setCookies(prev => prev + cookiesPerSecond / 10)
    }, 100)
    return () => clearInterval(interval)
  }, [cookiesPerSecond])

  const handleClick = () => {
    setCookies(prev => prev + 1)
  }

  const buyUpgrade = (id) => {
    const upgrade = upgrades.find(u => u.id === id)
    if (cookies >= upgrade.cost) {
      setCookies(prev => prev - upgrade.cost)
      setUpgrades(prev => prev.map(u => 
        u.id === id 
          ? { ...u, count: u.count + 1, cost: Math.ceil(u.cost * 1.15) }
          : u
      ))
      setCookiesPerSecond(prev => prev + upgrade.cps)
    }
  }

  return (
    <div className="game">
      <div className="click-section">
        <h1>Cookie Clicker</h1>
        <div className="cookie-display">
          <p className="cookie-count">{Math.floor(cookies).toLocaleString()} cookies</p>
          <p className="cps">per second: {cookiesPerSecond.toFixed(1)}</p>
        </div>
        <button className="cookie-btn" onClick={handleClick}>
          🍪
        </button>
      </div>
      <div className="upgrade-section">
        <h2>Upgrades</h2>
        <div className="upgrades-list">
          {upgrades.map(upgrade => (
            <button
              key={upgrade.id}
              className="upgrade-btn"
              onClick={() => buyUpgrade(upgrade.id)}
              disabled={cookies < upgrade.cost}
            >
              <div className="upgrade-info">
                <span className="upgrade-name">{upgrade.name}</span>
                <span className="upgrade-cost">{upgrade.cost.toLocaleString()} cookies</span>
              </div>
              <div className="upgrade-stats">
                <span>+{upgrade.cps} CPS</span>
                <span>owned: {upgrade.count}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App