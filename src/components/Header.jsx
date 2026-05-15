import { useTheme } from '../context/ThemeContext'

function Header() {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="header">
      
      {/* App Title */}
      <h1 className="header__title">CountryPeek</h1>

      {/* Navigation / Controls */}
      <nav className="header__nav">

        {/* Theme Toggle Button */}
        <button
          className="theme-toggle"
          onClick={toggleTheme}
        >
          {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
        </button>

      </nav>

    </header>
  )
}

export default Header