
import { useState } from 'react';
import './Home.css';

function Home() {

    // Estado para guardar el destino escrito por el usuario
    const [destination, setDestination] = useState('');

    // Estado para guardar el destino que se ha buscado
    const [searchedDestination, setSearchedDestination] = useState('');

    // Función que se ejecuta al enviar el formulario
    function handleSearch(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (destination.trim() === '') {
            return;
        }

        setSearchedDestination(destination.trim());
    }

    return (
        <main className="home">
            <section className="home-hero">

                <h1>Descubre nuevos destinos</h1>

                <p>
                    Encuentra lugares increíbles y prepara tu próxima aventura.
                </p>

                <form className="search-form" onSubmit={handleSearch}>

                    <input
                        type="text"
                        placeholder="¿A dónde quieres viajar?"
                        value={destination}
                        onChange={(event) => setDestination(event.target.value)}
                    />

                    <button type="submit">
                        Buscar
                    </button>

                </form>

                {searchedDestination !== '' && (
                    <p className="search-result">
                        Estás buscando: <strong>{searchedDestination}</strong>
                    </p>
                )}

            </section>
        </main>
    );
}

export default Home;
