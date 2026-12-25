
import { Link } from 'react-router-dom';
import type { Destination } from '../data/destinations';

interface DestinationCardProps {
    destination: Destination;
    isFavorite: boolean;
    onToggleFavorite: () => void;
}

function DestinationCard({
    destination,
    isFavorite,
    onToggleFavorite
}: DestinationCardProps) {

    return (

        <article className="destination-card">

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
                    onClick={onToggleFavorite}
                >
                    {isFavorite
                        ? '❤️ Quitar de favoritos'
                        : '♡ Añadir a favoritos'}
                </button>

            </div>

        </article>

    );
}

export default DestinationCard;
