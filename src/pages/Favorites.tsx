
import { useContext } from 'react';
import { FavoritesContext } from '../context/FavoritesContextDefinition';
import './Favorites.css';

function Favorites() {

    const context = useContext(FavoritesContext);

    if (!context) {
        throw new Error(
            'Favorites debe estar dentro de FavoritesProvider'
        );
    }

    const { favorites, removeFavorite } = context;

    return (
        <main className="favorites">

            <section className="favorites-heading">
                <h1>Mis destinos favoritos</h1>

                <p>
                    Aquí encontrarás los destinos que hayas guardado
                    para tu próximo viaje.
                </p>
            </section>

            {favorites.length === 0 ? (

                <section className="favorites-empty">
                    <h2>Aún no tienes favoritos</h2>

                    <p>
                        Explora nuestros destinos y guarda los que más te gusten.
                    </p>
                </section>

            ) : (

                <section className="destinations-grid">

                    {favorites.map((destination) => (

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

                                <span>{destination.country}</span>

                                <p>{destination.description}</p>

                                <button
                                    onClick={() => removeFavorite(destination.id)}
                                >
                                    ❤️ Quitar de favoritos
                                </button>

                            </div>

                        </article>

                    ))}

                </section>

            )}

        </main>
    );
}

export default Favorites;
