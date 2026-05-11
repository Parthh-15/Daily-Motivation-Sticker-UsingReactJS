import { useState, useEffect, useCallback } from "react";
import { fetchQuote } from "../services/quoteService";

export function useQuote() {
    const [quote, setQuote] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const getNewQuote = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const q = await fetchQuote();
            setQuote(q);
        } catch (err) {
            setError("Could not fetch quote. Please try again.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        getNewQuote();
    }, [getNewQuote]);

    return { quote, loading, error, getNewQuote };
}
