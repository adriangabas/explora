
export interface Destination {
    id: number;
    name: string;
    country: string;
    description: string;
    image: string;
}

export const destinations: Destination[] = [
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
