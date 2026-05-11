import { useState, useEffect } from "react";

const STORAGE_KEY = "motivation_favorites";

function loadFavorites() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}

export function useFavorites() {
    const [favorites, setFavorites] = useState(loadFavorites);

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    }, [favorites]);

    const addFavorite = (quote) => {
        setFavorites((prev) => {
            const exists = prev.some(
                (f) => f.text === quote.text && f.author === quote.author
            );
            if (exists) return prev;
            return [{ ...quote, savedAt: Date.now() }, ...prev];
        });
    };

    const removeFavorite = (quote) => {
        setFavorites((prev) =>
            prev.filter((f) => !(f.text === quote.text && f.author === quote.author))
        );
    };

    const isFavorite = (quote) => {
        if (!quote) return false;
        return favorites.some(
            (f) => f.text === quote.text && f.author === quote.author
        );
    };

    return { favorites, addFavorite, removeFavorite, isFavorite };
}
