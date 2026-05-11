import { useState, useCallback } from "react";
import styles from "./ActionBar.module.css";

export default function ActionBar({ quote, loading, onNewQuote, isFavorite, onToggleFavorite }) {
    const [copied, setCopied] = useState(false);

    const handleCopy = useCallback(async () => {
        if (!quote) return;
        try {
            await navigator.clipboard.writeText(`"${quote.text}" — ${quote.author}`);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        } catch {
            // Fallback for older browsers
            const ta = document.createElement("textarea");
            ta.value = `"${quote.text}" — ${quote.author}`;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            document.body.removeChild(ta);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    }, [quote]);

    return (
        <div className={styles.bar}>
            {/* New Quote button */}
            <button
                className={`${styles.btn} ${styles.primary} ${loading ? styles.spinning : ""}`}
                onClick={onNewQuote}
                disabled={loading}
                aria-label="Get new quote"
            >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="23 4 23 10 17 10" />
                    <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
                </svg>
                New Quote
            </button>

            {/* Copy button */}
            <button
                className={styles.btn}
                onClick={handleCopy}
                disabled={!quote}
                aria-label="Copy quote"
            >
                {copied && <span className={styles.toast}>Copied!</span>}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                Copy
            </button>

            {/* Like / Favorite button */}
            <button
                className={`${styles.btn} ${isFavorite ? styles.liked : ""}`}
                onClick={onToggleFavorite}
                disabled={!quote}
                aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
            >
                <svg viewBox="0 0 24 24" fill={isFavorite ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
                {isFavorite ? "Liked" : "Like"}
            </button>
        </div>
    );
}
