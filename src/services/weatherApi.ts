
export interface City {
    id: number;
    name: string;
    country: string;
    latitude: number;
    longitude: number;
}

interface GeocodingResponse {
    results?: City[];
}

// Buscar ciudades por su nombre
export async function searchCities(city: string): Promise<City[]> {

    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=10&language=es&format=json`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error('Error al buscar ciudades');
    }

    const data: GeocodingResponse = await response.json();

    return data.results || [];
}

export interface WeatherData {
    temperature_2m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    wind_speed_10m: number;
    weather_code: number;
}

interface WeatherResponse {
    current: WeatherData;
}

// Consultar el tiempo actual de una ciudad
export async function getCurrentWeather(
    latitude: number,
    longitude: number
): Promise<WeatherData> {

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code&timezone=auto`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error('Error al consultar el tiempo');
    }

    const data: WeatherResponse = await response.json();

    return data.current;
}

export interface AirQualityData {
    pm10: number;
    pm2_5: number;
    us_aqi: number;
    european_aqi: number;
}

interface AirQualityResponse {
    current: AirQualityData;
}

// Consultar la calidad del aire de una ciudad
export async function getAirQuality(
    latitude: number,
    longitude: number
): Promise<AirQualityData> {

    const url = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${latitude}&longitude=${longitude}&current=pm10,pm2_5,us_aqi,european_aqi&timezone=auto`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error('Error al consultar la calidad del aire');
    }

    const data: AirQualityResponse = await response.json();

    return data.current;
}


