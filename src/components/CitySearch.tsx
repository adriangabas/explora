
import { useState } from 'react';
import {
    searchCities,
    getCurrentWeather,
    getAirQuality,
    type City,
    type WeatherData,
    type AirQualityData
} from '../services/weatherApi';

import './CitySearch.css';

// Interpretar los códigos meteorológicos
function getWeatherDescription(code: number): string {

    if (code === 0) return '☀️ Despejado';
    if (code === 1) return '🌤️ Mayormente despejado';
    if (code === 2) return '⛅ Parcialmente nublado';
    if (code === 3) return '☁️ Nublado';

    if ([45, 48].includes(code)) return '🌫️ Niebla';

    if ([51, 53, 55].includes(code)) return '🌦️ Llovizna';

    if ([56, 57].includes(code)) return '🌧️ Llovizna helada';

    if ([61, 63, 65].includes(code)) return '🌧️ Lluvia';

    if ([66, 67].includes(code)) return '🌧️ Lluvia helada';

    if ([71, 73, 75, 77].includes(code)) return '❄️ Nieve';

    if ([80, 81, 82].includes(code)) return '🌧️ Chubascos';

    if ([85, 86].includes(code)) return '🌨️ Chubascos de nieve';

    if (code === 95) return '⛈️ Tormenta';

    if ([96, 99].includes(code)) return '⛈️ Tormenta con granizo';

    return 'Desconocido';
}

// Interpretar el índice europeo de calidad del aire
function getAirQualityDescription(aqi: number) {

    if (aqi <= 20) {
        return {
            label: 'Buena',
            className: 'air-good'
        };
    }

    if (aqi <= 40) {
        return {
            label: 'Aceptable',
            className: 'air-fair'
        };
    }

    if (aqi <= 60) {
        return {
            label: 'Moderada',
            className: 'air-moderate'
        };
    }

    if (aqi <= 80) {
        return {
            label: 'Mala',
            className: 'air-poor'
        };
    }

    if (aqi <= 100) {
        return {
            label: 'Muy mala',
            className: 'air-very-poor'
        };
    }

    return {
        label: 'Extremadamente mala',
        className: 'air-extreme'
    };
}

function CitySearch() {

    const [cityName, setCityName] = useState('');
    const [cities, setCities] = useState<City[]>([]);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Estados de meteorología
    const [weatherData, setWeatherData] = useState<Record<number, WeatherData>>({});
    const [loadingCityId, setLoadingCityId] = useState<number | null>(null);
    const [weatherErrors, setWeatherErrors] = useState<Record<number, string>>({});

    // Estados de calidad del aire
    const [airQualityData, setAirQualityData] = useState<Record<number, AirQualityData>>({});
    const [loadingAirId, setLoadingAirId] = useState<number | null>(null);
    const [airErrors, setAirErrors] = useState<Record<number, string>>({});

    // Buscar ciudades
    async function handleSearch(event: React.FormEvent<HTMLFormElement>) {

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

                        <button
                            type="button"
                            onClick={() => handleWeather(city)}
                            disabled={loadingCityId === city.id}
                        >
                            {loadingCityId === city.id
                                ? 'Consultando...'
                                : 'Consultar tiempo'}
                        </button>

                        {weatherErrors[city.id] && (
                            <p className="city-error">
                                {weatherErrors[city.id]}
                            </p>
                        )}

                        {weatherData[city.id] && (

                            <div className="weather-info">

                                <h4>Tiempo actual</h4>

                                <p>
                                    Temperatura: {weatherData[city.id].temperature_2m} °C
                                </p>

                                <p>
                                    Sensación térmica: {weatherData[city.id].apparent_temperature} °C
                                </p>

                                <p>
                                    Humedad: {weatherData[city.id].relative_humidity_2m} %
                                </p>

                                <p>
                                    Viento: {weatherData[city.id].wind_speed_10m} km/h
                                </p>

                                <p>
                                    Estado del cielo: {
                                        getWeatherDescription(
                                            weatherData[city.id].weather_code
                                        )
                                    }
                                </p>

                            </div>

                        )}

                        <button
                            type="button"
                            onClick={() => handleAirQuality(city)}
                            disabled={loadingAirId === city.id}
                        >
                            {loadingAirId === city.id
                                ? 'Consultando...'
                                : 'Consultar calidad del aire'}
                        </button>

                        {airErrors[city.id] && (
                            <p className="city-error">
                                {airErrors[city.id]}
                            </p>
                        )}

                        {airQualityData[city.id] && (

                            <div className="weather-info">

                                <h4>Calidad del aire</h4>

                                <p>
                                    Índice europeo: {airQualityData[city.id].european_aqi}
                                </p>

                                <p>
                                    Valoración: {' '}
                                    <span className={
                                        getAirQualityDescription(
                                            airQualityData[city.id].european_aqi
                                        ).className
                                    }>
                                        {getAirQualityDescription(
                                            airQualityData[city.id].european_aqi
                                        ).label}
                                    </span>
                                </p>

                                <p>
                                    Índice estadounidense: {airQualityData[city.id].us_aqi}
                                </p>

                                <p>
                                    PM2.5: {airQualityData[city.id].pm2_5} µg/m³
                                </p>

                                <p>
                                    PM10: {airQualityData[city.id].pm10} µg/m³
                                </p>

                            </div>

                        )}

                    </article>

                ))}

            </div>

        </section>

    );
}

export default CitySearch;
