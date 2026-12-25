
import { useContext } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FavoritesContext } from '../context/FavoritesContext';

import { destinations } from '../data/destinations';

import './DestinationDetails.css';

function DestinationDetails() {

    const { id } = useParams();

    const context = useContext(FavoritesContext);

    if (!context) {
        throw new Error(
            'DestinationDetails debe estar dentro de FavoritesProvider'
        );
    }

    const { addFavorite, removeFavorite, isFavorite } = context;

    // Buscar el destino mediante su identificador
    const destination = destinations.find(
        (item) => item.id === Number(id)
    );

    // Comprobar si existe el destino
    if (!destination) {
        return (
            <main className="destination-details">
                <h1>Destino no encontrado</h1>

                <Link to="/destinos">
                    Volver a destinos
                </Link>
            </main>
        );
    }

    return (
        <main className="destination-details">

            <Link to="/destinos" className="back-link">
                ← Volver a destinos
            </Link>

            {/* Información principal */}
            <section className="destination-detail-card">

                <img
                    src={destination.image}
                    alt={destination.name}
                />

                <div className="destination-detail-info">

                    <p className="detail-country">
                        {destination.country}
                    </p>

                    <h1>{destination.name}</h1>

                    <p className="detail-description">
                        {destination.description}
                    </p>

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

            </section>

            {/* Lugares de interés */}
            <section className="detail-section">

                <h2>Lugares de interés</h2>

                <ul>
                    {destination.placesOfInterest.map((place, index) => (
                        <li key={index}>{place}</li>
                    ))}
                </ul>

            </section>

            {/* Actividades recomendadas */}
            <section className="detail-section">

                <h2>Actividades recomendadas</h2>

                <ul>
                    {destination.activities.map((activity, index) => (
                        <li key={index}>{activity}</li>
                    ))}
                </ul>

            </section>

            {/* Curiosidades */}
            <section className="detail-section">

                <h2>Curiosidades</h2>

                <ul>
                    {destination.curiosities.map((curiosity, index) => (
                        <li key={index}>{curiosity}</li>
                    ))}
                </ul>

            </section>

            {/* Consejos para el viajero */}
            <section className="detail-section">

                <h2>Consejos para el viajero</h2>

                <ul>
                    {destination.travelTips.map((tip, index) => (
                        <li key={index}>{tip}</li>
                    ))}
                </ul>

            </section>

        </main>
    );
}

export default DestinationDetails;
