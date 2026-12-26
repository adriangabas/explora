
import type { WeatherData } from '../services/weatherApi';

interface WeatherPanelProps {
    weather: WeatherData | undefined;
    loading: boolean;
    error: string | undefined;
    onConsult: () => void;
}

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

function WeatherPanel({
    weather,
    loading,
    error,
    onConsult
}: WeatherPanelProps) {

    return (
        <>
            <button
                type="button"
                onClick={onConsult}
                disabled={loading}
            >
                {loading ? 'Consultando...' : 'Consultar tiempo'}
            </button>

            {error && (
                <p className="city-error">{error}</p>
            )}

            {weather && (
                <div className="weather-info">

                    <h4>Tiempo actual</h4>

                    <p>
                        Temperatura: {weather.temperature_2m} °C
                    </p>

                    <p>
                        Sensación térmica: {weather.apparent_temperature} °C
                    </p>

                    <p>
                        Humedad: {weather.relative_humidity_2m} %
                    </p>

                    <p>
                        Viento: {weather.wind_speed_10m} km/h
                    </p>

                    <p>
                        Estado del cielo: {
                            getWeatherDescription(weather.weather_code)
                        }
                    </p>

                </div>
            )}
        </>
    );
}

export default WeatherPanel;
