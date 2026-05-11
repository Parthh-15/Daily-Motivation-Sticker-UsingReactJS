import { useState, useCallback, useEffect } from "react";
import { useQuote } from "./hooks/useQuote";
import { useFavorites } from "./hooks/useFavorites";
import PostItNote from "./components/PostItNote";
import ActionBar from "./components/ActionBar";
import ThemeToggle from "./components/ThemeToggle";
import FavoritesDrawer, { FavoritesTrigger } from "./components/FavoritesDrawer";
import styles from "./App.module.css";

function getInitialTheme() {
  const saved = localStorage.getItem("motivation_theme");
  if (saved) return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export default function App() {
  const { quote, loading, error, getNewQuote } = useQuote();
  const { favorites, addFavorite, removeFavorite, isFavorite } = useFavorites();
  const [theme, setTheme] = useState(getInitialTheme);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [quotesViewed, setQuotesViewed] = useState(1);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("motivation_theme", theme);
  }, [theme]);

  // Keyboard shortcut: Space = new quote
  useEffect(() => {
    const handler = (e) => {
      if (e.code === "Space" && e.target === document.body) {
        e.preventDefault();
        getNewQuote();
        setQuotesViewed((v) => v + 1);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [getNewQuote]);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === "light" ? "dark" : "light"));
  }, []);

  const handleNewQuote = useCallback(() => {
    getNewQuote();
    setQuotesViewed((v) => v + 1);
  }, [getNewQuote]);

  const handleToggleFavorite = useCallback(() => {
    if (!quote) return;
    if (isFavorite(quote)) {
      removeFavorite(quote);
    } else {
      addFavorite(quote);
    }
  }, [quote, isFavorite, removeFavorite, addFavorite]);

  return (
    <>
      {/* Animated background */}
      <div className={styles.bgArt}>
        <div className={styles.blob1} />
        <div className={styles.blob2} />
        <div className={styles.blob3} />
      </div>

      {/* Fixed controls */}
      <FavoritesTrigger
        count={favorites.length}
        onClick={() => setDrawerOpen(true)}
      />
      <ThemeToggle theme={theme} onToggle={toggleTheme} />

      {/* Main content */}
      <main className={styles.app}>
        <div className={styles.brand}>
          <div className={styles.brandIcon}>✦</div>
          <h1 className={styles.brandTitle}>Daily Motivation</h1>
          <p className={styles.subtitle}>A little spark for your day</p>
        </div>

        <div className={styles.content}>
          <PostItNote quote={quote} loading={loading} />

          {error && <p className={styles.errorMsg}>{error}</p>}

          <ActionBar
            quote={quote}
            loading={loading}
            onNewQuote={handleNewQuote}
            isFavorite={quote ? isFavorite(quote) : false}
            onToggleFavorite={handleToggleFavorite}
          />
        </div>

        {/* Stats section */}
        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statValue}>{quotesViewed}</span>
            <span className={styles.statLabel}>Viewed</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>{favorites.length}</span>
            <span className={styles.statLabel}>Saved</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>
              {new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" })}
            </span>
            <span className={styles.statLabel}>Today</span>
          </div>
        </div>

        <div className={styles.hint}>
          Press <span className={styles.kbd}>Space</span> for a new quote
        </div>

        <footer className={styles.footer}>✦ Crafted with care</footer>
      </main>

      {/* Favorites drawer */}
      <FavoritesDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        favorites={favorites}
        onRemove={removeFavorite}
      />
    </>
  );
}
