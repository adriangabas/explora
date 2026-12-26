
import { useState } from 'react';

import {
    searchCities,
    getCurrentWeather,
    getAirQuality,
    type City,
    type WeatherData,
    type AirQualityData
} from '../services/weatherApi';

import WeatherPanel from './WeatherPanel';
import AirQualityPanel from './AirQualityPanel';

import './CitySearch.css';

function CitySearch() {

    const [cityName, setCityName] = useState('');
    const [cities, setCities] = useState<City[]>([]);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Estados de meteorología
    const [weatherData, setWeatherData] =
        useState<Record<number, WeatherData>>({});

    const [loadingCityId, setLoadingCityId] =
        useState<number | null>(null);

    const [weatherErrors, setWeatherErrors] =
        useState<Record<number, string>>({});

    // Estados de calidad del aire
    const [airQualityData, setAirQualityData] =
        useState<Record<number, AirQualityData>>({});

    const [loadingAirId, setLoadingAirId] =
        useState<number | null>(null);

    const [airErrors, setAirErrors] =
        useState<Record<number, string>>({});

    // Buscar ciudades
    async function handleSearch(
        event: React.FormEvent<HTMLFormElement>
    ) {

        event.preventDefault();

        if (cityName.trim() === '') {
            return;
        }

        setLoading(true);
        setError('');
        setCities([]);
        setWeatherData({});
        setWeatherErrors({});
        setAirQualityData({});
        setAirErrors({});

        try {

            const results = await searchCities(cityName.trim());

            setCities(results);

            if (results.length === 0) {
                setError('No se han encontrado ciudades.');
            }

        } catch {

            setError('No se ha podido conectar con el servicio.');

        } finally {

            setLoading(false);

        }
    }

    // Consultar meteorología
    async function handleWeather(city: City) {

        setLoadingCityId(city.id);

        setWeatherErrors((previous) => ({
            ...previous,
            [city.id]: ''
        }));

        try {

            const weather = await getCurrentWeather(
                city.latitude,
                city.longitude
            );

            setWeatherData((previous) => ({
                ...previous,
                [city.id]: weather
            }));

        } catch {

            setWeatherErrors((previous) => ({
                ...previous,
                [city.id]: 'No se ha podido consultar el tiempo.'
            }));

        } finally {

            setLoadingCityId(null);

        }
    }

    // Consultar calidad del aire
    async function handleAirQuality(city: City) {

        setLoadingAirId(city.id);

        setAirErrors((previous) => ({
            ...previous,
            [city.id]: ''
        }));

        try {

            const airQuality = await getAirQuality(
                city.latitude,
                city.longitude
            );

            setAirQualityData((previous) => ({
                ...previous,
                [city.id]: airQuality
            }));

        } catch {

            setAirErrors((previous) => ({
                ...previous,
                [city.id]: 'No se ha podido consultar la calidad del aire.'
            }));

        } finally {

            setLoadingAirId(null);

        }
    }

    return (

        <section className="city-search">

            <h2>Busca cualquier ciudad</h2>

            <p>
                Descubre información geográfica de ciudades de todo el mundo.
            </p>

            <form onSubmit={handleSearch}>

                <input
                    type="text"
                    placeholder="Escribe una ciudad..."
                    value={cityName}
                    onChange={(event) => setCityName(event.target.value)}
                />

                <button type="submit" disabled={loading}>
                    {loading ? 'Buscando...' : 'Buscar ciudad'}
                </button>

            </form>

            {loading && <p>Cargando resultados...</p>}

            {error !== '' && (
                <p className="city-error">{error}</p>
            )}

            <div className="city-results">

                {cities.map((city) => (

                    <article key={city.id} className="city-card">

                        <h3>{city.name}</h3>

                        <p>{city.country}</p>

                        <p>Latitud: {city.latitude}</p>

                        <p>Longitud: {city.longitude}</p>

                        <WeatherPanel
                            weather={weatherData[city.id]}
                            loading={loadingCityId === city.id}
                            error={weatherErrors[city.id]}
                            onConsult={() => handleWeather(city)}
                        />

                        <AirQualityPanel
                            airQuality={airQualityData[city.id]}
                            loading={loadingAirId === city.id}
                            error={airErrors[city.id]}
                            onConsult={() => handleAirQuality(city)}
                        />

                    </article>

                ))}

            </div>

        </section>

    );
}

export default CitySearch;
