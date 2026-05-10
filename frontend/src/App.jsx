import { useState } from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'

function App() {
  const [activeView, setActiveView] = useState('Overview')

  return (
    <div className="app-shell">
      <Navbar activeView={activeView} />
      <div className="layout-body">
        <Sidebar activeView={activeView} onChangeView={setActiveView} />
        <Dashboard activeView={activeView} />
      </div>
    </div>
  )
}

export default App
