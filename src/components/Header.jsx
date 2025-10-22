import { useTheme } from './useTheme'

const Header = () => {
    const { theme, toggleTheme } = useTheme();
    
    return (
        <header className={`header ${theme}`}> {/* Aplico la clase 'header' y la clase del tema */}
            <h2>Mi App - Tema: {theme}</h2>
            <button
                className={`theme-button ${theme}`} // Aplico la clase 'theme-button' y la clase del tema
                onClick={toggleTheme}
            >
                {theme === 'light' ? '🌙 Cambiar a Oscuro' : '☀️ Cambiar a Claro'}
            </button>
        </header>
    )
}

export default Header; 
