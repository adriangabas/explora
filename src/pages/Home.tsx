
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';
import CitySearch from '../components/CitySearch';


function Home() {

    // Estado para guardar el destino escrito por el usuario
    const [destination, setDestination] = useState('');

    // Hook para navegar entre páginas
    const navigate = useNavigate();

    // Función que se ejecuta al enviar el formulario
    function handleSearch(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const search = destination.trim();

        if (search === '') {
            return;
        }

        navigate(`/destinos?buscar=${encodeURIComponent(search)}`);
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

            </section>
            <CitySearch />
        </main>
    );
}

export default Home;
