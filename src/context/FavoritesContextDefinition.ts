import { createContext } from 'react';

export interface Destination {
    id: number;
    name: string;
    country: string;
    image: string;
    description: string;
}

export interface FavoritesContextType {
    favorites: Destination[];
    addFavorite: (destination: Destination) => void;
    removeFavorite: (id: number) => void;
    isFavorite: (id: number) => boolean;
}

export const FavoritesContext =
    createContext<FavoritesContextType | null>(null);