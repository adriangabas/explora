
import { useContext, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FavoritesContext } from '../context/FavoritesContext';
import './Destinations.css';

interface Destination {
    id: number;
    name: string;
    country: string;
    description: string;
    image: string;
}

const destinations: Destination[] = [
    {
        id: 1,
        name: 'París',
        country: 'Francia',
        description: 'Descubre la ciudad del amor, sus monumentos y su encanto.',
        image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800'
    },
    {
        id: 2,
        name: 'Roma',
        country: 'Italia',
        description: 'Viaja al pasado entre monumentos y calles históricas.',
        image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800'
    },
    {
        id: 3,
        name: 'Tokio',
        country: 'Japón',
        description: 'Una ciudad fascinante donde tradición y tecnología se unen.',
        image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800'
    },
    {
        id: 4,
        name: 'Nueva York',
        country: 'Estados Unidos',
        description: 'Descubre la ciudad que nunca duerme y sus impresionantes rascacielos.',
        image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800'
    },
    {
        id: 5,
        name: 'Santorini',
        country: 'Grecia',
        description: 'Disfruta de sus casas blancas y sus espectaculares vistas al mar.',
        image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800'
    },
    {
        id: 6,
        name: 'Londres',
        country: 'Reino Unido',
        description: 'Explora una ciudad llena de historia, cultura y lugares emblemáticos.',
        image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800'
    }
];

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

                                <button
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
