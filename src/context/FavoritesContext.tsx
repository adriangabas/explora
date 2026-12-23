
import { createContext, useState, useEffect } from 'react';

interface Destination {
    id: number;
    name: string;
    country: string;
    image: string;
    description: string;
}

interface FavoritesContextType {
    favorites: Destination[];
    addFavorite: (destination: Destination) => void;
    removeFavorite: (id: number) => void;
    isFavorite: (id: number) => boolean;
}

export const FavoritesContext = createContext<FavoritesContextType | null>(null);

interface FavoritesProviderProps {
    children: React.ReactNode;
}

export function FavoritesProvider({ children }: FavoritesProviderProps) {

    const [favorites, setFavorites] = useState<Destination[]>(() => {
        const savedFavorites = localStorage.getItem('favorites');

        return savedFavorites ? JSON.parse(savedFavorites) : [];
    });

    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites));
    }, [favorites]);

    function addFavorite(destination: Destination) {
        setFavorites([...favorites, destination]);
    }

    function removeFavorite(id: number) {
        setFavorites(favorites.filter(destination => destination.id !== id));
    }

    function isFavorite(id: number) {
        return favorites.some(destination => destination.id === id);
    }

    return (
        <FavoritesContext.Provider
            value={{
                favorites,
                addFavorite,
                removeFavorite,
                isFavorite
            }}
        >
            {children}
        </FavoritesContext.Provider>
    );
}
