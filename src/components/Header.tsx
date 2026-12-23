
import { Link } from 'react-router-dom';
import './Header.css';

function Header() {
    return (
        <header>
            <h1>Explora</h1>

            <nav>
                <Link to="/">Inicio</Link>
                <Link to="/destinos">Destinos</Link>
                <Link to="/favoritos">Favoritos</Link>
            </nav>
        </header>
    );
}

export default Header;
