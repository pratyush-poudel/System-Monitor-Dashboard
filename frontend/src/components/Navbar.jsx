function Navbar({ activeView }) {
  return (
    <header className="navbar">
      <h1 className="navbar-title">Smart System Monitoring Dashboard</h1>
      <span className="navbar-badge">Live {activeView}</span>
    </header>
  )
}

export default Navbar
