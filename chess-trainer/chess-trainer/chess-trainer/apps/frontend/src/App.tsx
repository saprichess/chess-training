import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { PreferencesProvider } from './context/PreferencesContext'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import GameReview from './pages/GameReview'
import Training from './pages/Training'
import Puzzles from './pages/Puzzles'
import Settings from './pages/Settings'
import './App.css'

function App() {
  const [username, setUsername] = useState<string | null>(localStorage.getItem('chessUsername'))

  return (
    <PreferencesProvider>
      <Router>
        <div className="app">
          <Navbar username={username} />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home username={username} onUsernameSet={setUsername} />} />
              <Route path="/review" element={<GameReview username={username} />} />
              <Route path="/training" element={<Training />} />
              <Route path="/puzzles" element={<Puzzles />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </main>
        </div>
      </Router>
    </PreferencesProvider>
  )
}

export default App
