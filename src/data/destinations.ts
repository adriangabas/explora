
export interface Destination {
    id: number;
    name: string;
    country: string;
    description: string;
    image: string;
    placesOfInterest: string[];
    activities: string[];
    curiosities: string[];
    travelTips: string[];
}

export const destinations: Destination[] = [

    {
        id: 1,
        name: 'París',
        country: 'Francia',
        description: 'Descubre la ciudad del amor, sus monumentos y su encanto.',
        image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800',

        placesOfInterest: [
            'Torre Eiffel',
            'Museo del Louvre',
            'Catedral de Notre-Dame',
            'Arco del Triunfo'
        ],

        activities: [
            'Pasear por las calles de Montmartre.',
            'Realizar un crucero por el río Sena.',
            'Visitar los museos y galerías de arte.',
            'Disfrutar de la gastronomía francesa.'
        ],

        curiosities: [
            'La Torre Eiffel fue construida para la Exposición Universal de 1889.',
            'París es conocida como la ciudad de la luz.'
        ],

        travelTips: [
            'Utiliza el metro para desplazarte por la ciudad.',
            'Reserva con antelación las entradas de los monumentos más visitados.'
        ]
    },

    {
        id: 2,
        name: 'Roma',
        country: 'Italia',
        description: 'Viaja al pasado entre monumentos y calles históricas.',
        image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800',

        placesOfInterest: [
            'Coliseo Romano',
            'Fontana di Trevi',
            'Panteón de Agripa',
            'Foro Romano'
        ],

        activities: [
            'Recorrer los monumentos de la antigua Roma.',
            'Visitar la Ciudad del Vaticano.',
            'Probar la gastronomía italiana.',
            'Pasear por el barrio del Trastevere.'
        ],

        curiosities: [
            'Roma es conocida como la Ciudad Eterna.',
            'El Coliseo es uno de los monumentos más representativos del Imperio romano.'
        ],

        travelTips: [
            'Lleva calzado cómodo para recorrer sus calles.',
            'Reserva las entradas del Coliseo y los Museos Vaticanos.'
        ]
    },

    {
        id: 3,
        name: 'Tokio',
        country: 'Japón',
        description: 'Una ciudad fascinante donde tradición y tecnología se unen.',
        image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800',

        placesOfInterest: [
            'Templo Sensō-ji',
            'Tokyo Skytree',
            'Cruce de Shibuya',
            'Palacio Imperial'
        ],

        activities: [
            'Explorar los barrios de Shibuya y Shinjuku.',
            'Visitar templos tradicionales japoneses.',
            'Probar la gastronomía japonesa.',
            'Descubrir las tiendas y tecnología de Akihabara.'
        ],

        curiosities: [
            'Tokio es una de las mayores áreas metropolitanas del mundo.',
            'La ciudad combina rascacielos modernos con templos tradicionales.'
        ],

        travelTips: [
            'Utiliza las tarjetas de transporte para desplazarte.',
            'Respeta las normas de comportamiento y convivencia locales.'
        ]
    },

    {
        id: 4,
        name: 'Nueva York',
        country: 'Estados Unidos',
        description: 'Descubre la ciudad que nunca duerme y sus impresionantes rascacielos.',
        image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800',

        placesOfInterest: [
            'Estatua de la Libertad',
            'Times Square',
            'Central Park',
            'Empire State Building'
        ],

        activities: [
            'Pasear por Central Park.',
            'Visitar los miradores de los rascacielos.',
            'Recorrer Manhattan.',
            'Disfrutar de un espectáculo en Broadway.'
        ],

        curiosities: [
            'Nueva York está formada por cinco distritos.',
            'Times Square es uno de los lugares más conocidos de Manhattan.'
        ],

        travelTips: [
            'Utiliza el metro para moverte por la ciudad.',
            'Planifica las visitas por barrios para aprovechar el tiempo.'
        ]
    },

    {
        id: 5,
        name: 'Santorini',
        country: 'Grecia',
        description: 'Disfruta de sus casas blancas y sus espectaculares vistas al mar.',
        image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800',

        placesOfInterest: [
            'Oia',
            'Fira',
            'Playa Roja',
            'Yacimiento arqueológico de Akrotiri'
        ],

        activities: [
            'Contemplar el atardecer en Oia.',
            'Disfrutar de sus playas volcánicas.',
            'Realizar excursiones en barco.',
            'Descubrir la gastronomía griega.'
        ],

        curiosities: [
            'Santorini tiene un origen volcánico.',
            'Sus playas presentan arena de diferentes colores debido a su origen geológico.'
        ],

        travelTips: [
            'Lleva protección solar durante los meses más cálidos.',
            'Reserva alojamiento y transporte con antelación en temporada alta.'
        ]
    },

    {
        id: 6,
        name: 'Londres',
        country: 'Reino Unido',
        description: 'Explora una ciudad llena de historia, cultura y lugares emblemáticos.',
        image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800',

        placesOfInterest: [
            'Big Ben',
            'Tower Bridge',
            'Palacio de Buckingham',
            'British Museum'
        ],

        activities: [
            'Visitar los mercados tradicionales.',
            'Pasear por Hyde Park.',
            'Descubrir los museos de la ciudad.',
            'Disfrutar de las vistas desde el London Eye.'
        ],

        curiosities: [
            'Londres cuenta con una de las redes de metro más antiguas del mundo.',
            'El Big Ben es realmente el nombre de la gran campana de la torre.'
        ],

        travelTips: [
            'Utiliza el transporte público para desplazarte.',
            'Lleva un paraguas o impermeable por los cambios de tiempo.'
        ]
    }

];
