
import { useContext, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { FavoritesContext } from '../context/FavoritesContext';
import { destinations } from '../data/destinations';
import './Destinations.css';

function Destinations() {

    const context = useContext(FavoritesContext);
    const [searchParams] = useSearchParams();

    const [selectedCountry, setSelectedCountry] = useState('');
    const [sortOrder, setSortOrder] = useState('asc');

    if (!context) {
        throw new Error(
            'Destinations debe estar dentro de FavoritesProvider'
        );
    }

    const { addFavorite, removeFavorite, isFavorite } = context;

    const search = searchParams.get('buscar')?.trim().toLowerCase() || '';

    // Filtrar por nombre o país
    const filteredBySearch = destinations.filter((destination) =>
        destination.name.toLowerCase().includes(search) ||
        destination.country.toLowerCase().includes(search)
    );

    // Filtrar por país seleccionado
    const filteredByCountry = filteredBySearch.filter((destination) =>
        selectedCountry === '' || destination.country === selectedCountry
    );

    // Ordenar destinos alfabéticamente
    const sortedDestinations = [...filteredByCountry].sort((a, b) => {
        return sortOrder === 'asc'
            ? a.name.localeCompare(b.name)
            : b.name.localeCompare(a.name);
    });

    // Obtener países disponibles
    const countries = [...new Set(destinations.map((destination) => destination.country))];

    // Limpiar filtros
    function clearFilters() {
        setSelectedCountry('');
        setSortOrder('asc');
    }

    return (
        <main className="destinations">

            <section className="destinations-heading">
                <h1>Explora nuestros destinos</h1>
                <p>
                    Encuentra tu próximo viaje entre algunos de los
                    lugares más increíbles del mundo.
                </p>
            </section>

            <section className="destination-filters">

                <div>
                    <label htmlFor="country-filter">Filtrar por país</label>

                    <select
                        id="country-filter"
                        value={selectedCountry}
                        onChange={(event) => setSelectedCountry(event.target.value)}
                    >
                        <option value="">Todos los países</option>

                        {countries.map((country) => (
                            <option key={country} value={country}>
                                {country}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label htmlFor="sort-order">Ordenar destinos</label>

                    <select
                        id="sort-order"
                        value={sortOrder}
                        onChange={(event) => setSortOrder(event.target.value)}
                    >
                        <option value="asc">Nombre: A - Z</option>
                        <option value="desc">Nombre: Z - A</option>
                    </select>
                </div>

                <button type="button" onClick={clearFilters}>
                    Limpiar filtros
                </button>

            </section>

            <p className="destination-count">
                Destinos encontrados: {sortedDestinations.length}
            </p>

            <section className="destinations-grid">

                {sortedDestinations.length > 0 ? (

                    sortedDestinations.map((destination) => (

                        <article
                            className="destination-card"
                            key={destination.id}
                        >

                            <img
                                src={destination.image}
                                alt={destination.name}
                            />

                            <div className="destination-info">

                                <h2>{destination.name}</h2>

                                <p className="destination-country">
                                    {destination.country}
                                </p>

                                <p>{destination.description}</p>

                                <Link to={`/destinos/${destination.id}`}>
                                    Ver detalles
                                </Link>

                                <button
                                    type="button"
                                    onClick={() => {
                                        if (isFavorite(destination.id)) {
                                            removeFavorite(destination.id);
                                        } else {
                                            addFavorite(destination);
                                        }
                                    }}
                                >
                                    {isFavorite(destination.id)
                                        ? '❤️ Quitar de favoritos'
                                        : '♡ Añadir a favoritos'}
                                </button>

                            </div>

                        </article>

                    ))

                ) : (

                    <p className="no-results">
                        No se han encontrado destinos.
                    </p>

                )}

            </section>

        </main>
    );
}

export default Destinations;
