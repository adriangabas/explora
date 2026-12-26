
interface FavoriteButtonProps {
    isFavorite: boolean;
    onToggleFavorite: () => void;
}

function FavoriteButton({
    isFavorite,
    onToggleFavorite
}: FavoriteButtonProps) {

    return (
        <button
            type="button"
            onClick={onToggleFavorite}
        >
            {isFavorite
                ? '❤️ Quitar de favoritos'
                : '♡ Añadir a favoritos'}
        </button>
    );
}

export default FavoriteButton;
