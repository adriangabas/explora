import './Header.css';
function Header() {
    return (
        <header>
            <h1>Explora</h1>
            <nav>
                <a href="/">Inicio</a>
                <a href="/destinos">Destinos</a>
                <a href="/favoritos">Favoritos</a>
            </nav>
        </header>
    );
}

export default Header;