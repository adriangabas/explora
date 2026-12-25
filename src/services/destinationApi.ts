// Información que recibimos de Wikipedia
export interface DestinationInfo {
    title: string;
    extract: string;
    image?: string;
    url: string;
}

// Estructura de la respuesta de Wikipedia
interface WikipediaResponse {
    title: string;
    extract: string;
    thumbnail?: {
        source: string;
    };
    content_urls: {
        desktop: {
            page: string;
        };
    };
}

// Consultar información de una ciudad en Wikipedia
export async function getDestinationInfo(
    city: string
): Promise<DestinationInfo> {

    const url = `https://es.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(city)}`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error('Error al consultar la información del destino');
    }

    const data: WikipediaResponse = await response.json();

    return {
        title: data.title,
        extract: data.extract,
        image: data.thumbnail?.source,
        url: data.content_urls.desktop.page
    };
}