
import type { AirQualityData } from '../services/weatherApi';

interface AirQualityPanelProps {
    airQuality: AirQualityData | undefined;
    loading: boolean;
    error: string | undefined;
    onConsult: () => void;
}

function getAirQualityDescription(aqi: number) {

    if (aqi <= 20) {
        return { label: 'Buena', className: 'air-good' };
    }

    if (aqi <= 40) {
        return { label: 'Aceptable', className: 'air-fair' };
    }

    if (aqi <= 60) {
        return { label: 'Moderada', className: 'air-moderate' };
    }

    if (aqi <= 80) {
        return { label: 'Mala', className: 'air-poor' };
    }

    if (aqi <= 100) {
        return { label: 'Muy mala', className: 'air-very-poor' };
    }

    return {
        label: 'Extremadamente mala',
        className: 'air-extreme'
    };
}

function AirQualityPanel({
    airQuality,
    loading,
    error,
    onConsult
}: AirQualityPanelProps) {

    const quality = airQuality
        ? getAirQualityDescription(airQuality.european_aqi)
        : null;

    return (
        <>
            <button
                type="button"
                onClick={onConsult}
                disabled={loading}
            >
                {loading
                    ? 'Consultando...'
                    : 'Consultar calidad del aire'}
            </button>

            {error && (
                <p className="city-error">{error}</p>
            )}

            {airQuality && quality && (
                <div className="weather-info">

                    <h4>Calidad del aire</h4>

                    <p>
                        Índice europeo: {airQuality.european_aqi}
                    </p>

                    <p>
                        Valoración:{' '}
                        <span className={quality.className}>
                            {quality.label}
                        </span>
                    </p>

                    <p>
                        Índice estadounidense: {airQuality.us_aqi}
                    </p>

                    <p>
                        PM2.5: {airQuality.pm2_5} µg/m³
                    </p>

                    <p>
                        PM10: {airQuality.pm10} µg/m³
                    </p>

                </div>
            )}
        </>
    );
}

export default AirQualityPanel;
