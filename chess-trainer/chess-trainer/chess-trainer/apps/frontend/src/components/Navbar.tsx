import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { sounds } from '../utils/sounds'
import './Navbar.css'

interface NavbarProps {
  username?: string | null
}

export default function Navbar({ username }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false)

  const handleMenuToggle = () => {
    sounds.playClick()
    setIsOpen(!isOpen)
  }

  const handleNavClick = () => {
    sounds.playNavigate()
    setIsOpen(false)
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          ♞ Chess Trainer
        </Link>

        <button className="menu-toggle" onClick={handleMenuToggle}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <ul className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <li>
            <Link to="/" onClick={handleNavClick}>Home</Link>
          </li>
          {username && (
            <>
              <li>
                <Link to="/review" onClick={handleNavClick}>Review Games</Link>
              </li>
              <li>
                <Link to="/training" onClick={handleNavClick}>Training</Link>
              </li>
              <li>
                <Link to="/puzzles" onClick={handleNavClick}>Puzzles</Link>
              </li>
              <li>
                <Link to="/settings" onClick={handleNavClick}>⚙️ Settings</Link>
              </li>
            </>
          )}
          <li className="user-info">
            {username && <span>Welcome, {username}!</span>}
          </li>
        </ul>
      </div>
    </nav>
  )
}
