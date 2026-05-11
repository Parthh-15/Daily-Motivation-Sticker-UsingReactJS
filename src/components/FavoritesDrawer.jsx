import { useEffect } from "react";
import styles from "./FavoritesDrawer.module.css";

export default function FavoritesDrawer({ open, onClose, favorites, onRemove }) {
    // Lock body scroll when drawer is open
    useEffect(() => {
        if (open) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => { document.body.style.overflow = ""; };
    }, [open]);

    return (
        <>
            {/* Overlay */}
            <div
                className={`${styles.overlay} ${open ? styles.overlayVisible : ""}`}
                onClick={onClose}
            />

            {/* Drawer panel */}
            <aside className={`${styles.drawer} ${open ? styles.drawerOpen : ""}`}>
                <div className={styles.header}>
                    <h2 className={styles.title}>Favorites</h2>
                    <button className={styles.closeBtn} onClick={onClose} aria-label="Close favorites">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>
                </div>

                <div className={styles.list}>
                    {favorites.length === 0 ? (
                        <div className={styles.empty}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                            </svg>
                            <p>No favorites yet.<br />Like a quote to save it here.</p>
                        </div>
                    ) : (
                        favorites.map((fav, i) => (
                            <div
                                className={styles.item}
                                key={`${fav.text}-${fav.author}`}
                                style={{ animationDelay: `${i * 0.05}s` }}
                            >
                                <p className={styles.itemText}>"{fav.text}"</p>
                                <div className={styles.itemFooter}>
                                    <span className={styles.itemAuthor}>— {fav.author}</span>
                                    <button
                                        className={styles.removeBtn}
                                        onClick={() => onRemove(fav)}
                                        aria-label="Remove from favorites"
                                    >
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="3 6 5 6 21 6" />
                                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </aside>
        </>
    );
}

// Trigger button to open the favorites drawer
export function FavoritesTrigger({ count, onClick }) {
    return (
        <button className={styles.trigger} onClick={onClick} aria-label="Open favorites">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
            </svg>
            {count > 0 && <span className={styles.badge}>{count}</span>}
        </button>
    );
}
