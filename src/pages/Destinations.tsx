
import { useContext } from 'react';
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

    if (!context) {
        throw new Error(
            'Destinations debe estar dentro de FavoritesProvider'
        );
    }

    const { addFavorite, removeFavorite, isFavorite } = context;

    // Recuperamos el texto de búsqueda de la URL
    const search = searchParams.get('buscar')?.trim().toLowerCase() || '';

    // Filtramos los destinos por nombre o país
    const filteredDestinations = destinations.filter((destination) =>
        destination.name.toLowerCase().includes(search) ||
        destination.country.toLowerCase().includes(search)
    );

    return (
        <main className="destinations">

            <section className="destinations-heading">
                <h1>Explora nuestros destinos</h1>
                <p>
                    Encuentra tu próximo viaje entre algunos de los
                    lugares más increíbles del mundo.
                </p>
            </section>

            <section className="destinations-grid">

                {filteredDestinations.length > 0 ? (

                    filteredDestinations.map((destination) => (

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
                        No se han encontrado destinos para tu búsqueda.
                    </p>

                )}

            </section>

        </main>
    );
}

export default Destinations;
