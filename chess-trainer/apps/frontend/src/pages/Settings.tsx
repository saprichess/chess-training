import { useNavigate } from 'react-router-dom'
import { usePreferences, THEMES, PIECE_MODELS } from '../context/PreferencesContext'
import { sounds } from '../utils/sounds'
import './Settings.css'

export default function Settings() {
  const navigate = useNavigate()
  const { preferences, setTheme, setPieceModel, setLanguage } = usePreferences()

  const handleLogout = () => {
    sounds.playNavigate()
    localStorage.removeItem('chessUsername')
    setTimeout(() => navigate('/'), 300)
  }

  return (
    <div className="settings">
      <h1>⚙️ Paramètres</h1>

      <div className="settings-grid">
        {/* Thèmes */}
        <div className="settings-card">
          <h2>🎨 Thèmes</h2>
          <div className="themes-grid">
            {Object.entries(THEMES).map(([key, theme]) => (
              <button
                key={key}
                className={`theme-btn ${preferences.theme === key ? 'active' : ''}`}
                style={{ backgroundColor: theme.bg }}
                onClick={() => {
                  sounds.playClick()
                  setTheme(key)
                }}
                title={theme.name}
              >
                {preferences.theme === key && '✓'}
              </button>
            ))}
          </div>
        </div>

        {/* Modèles de pièces */}
        <div className="settings-card">
          <h2>♟️ Modèles de Pièces</h2>
          <div className="pieces-grid">
            {Object.entries(PIECE_MODELS).map(([key, model]) => (
              <button
                key={key}
                className={`piece-btn ${preferences.pieceModel === key ? 'active' : ''}`}
                onClick={() => {
                  sounds.playClick()
                  setPieceModel(key)
                }}
              >
                <span className="pieces">{model}</span>
                <span className="piece-name">{key}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Langue */}
        <div className="settings-card">
          <h2>🌍 Langue</h2>
          <div className="language-buttons">
            {['fr', 'en', 'es'].map(lang => (
              <button
                key={lang}
                className={`lang-btn ${preferences.language === lang ? 'active' : ''}`}
                onClick={() => {
                  sounds.playClick()
                  setLanguage(lang)
                }}
              >
                {lang === 'fr' && '🇫🇷 Français'}
                {lang === 'en' && '🇬🇧 English'}
                {lang === 'es' && '🇪🇸 Español'}
              </button>
            ))}
          </div>
        </div>

        {/* Profil */}
        <div className="settings-card">
          <h2>👤 Profil</h2>
          <p className="current-user">Utilisateur: <strong>{localStorage.getItem('chessUsername')}</strong></p>
          <button className="btn-logout" onClick={handleLogout}>
            🚪 Se déconnecter
          </button>
          <button className="btn-change-profile" onClick={() => {
            sounds.playNavigate()
            localStorage.removeItem('chessUsername')
            navigate('/')
          }}>
            🔄 Changer de profil
          </button>
        </div>
      </div>
    </div>
  )
}
