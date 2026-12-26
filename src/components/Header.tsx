
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

import './Header.css';

function Header() {

    const { theme, toggleTheme } = useTheme();

    return (
        <header>

            <h1>Explora</h1>

            <nav>
                <Link to="/">Inicio</Link>
                <Link to="/destinos">Destinos</Link>
                <Link to="/favoritos">Favoritos</Link>
            </nav>

            <button
                type="button"
                className="theme-toggle"
                onClick={toggleTheme}
                aria-label={
                    theme === 'light'
                        ? 'Activar modo oscuro'
                        : 'Activar modo claro'
                }
            >
                {theme === 'light' ? '🌙 Modo oscuro' : '☀️ Modo claro'}
            </button>

        </header>
    );
}

export default Header;
