import { useMemo } from "react";
import styles from "./PostItNote.module.css";

const COLORS = ["colorWarm", "colorMint", "colorBlush", "colorSky", "colorLavender"];
const ROTATIONS = ["rotate1", "rotate2", "rotate3", "rotate4", "rotate5"];

export default function PostItNote({ quote, loading, apiSource }) {
    const { color, rotation } = useMemo(
        () => ({
            color: COLORS[Math.floor(Math.random() * COLORS.length)],
            rotation: ROTATIONS[Math.floor(Math.random() * ROTATIONS.length)],
        }),
        [quote]
    );

    return (
        <div className={styles.wrapper}>
            <div className={styles.tape} />
            <div
                className={`${styles.note} ${styles[color]} ${styles[rotation]} ${!loading ? styles.fadeIn : ""
                    }`}
                key={quote?.text}
            >
                <div className={styles.pin} />

                {loading ? (
                    <div className={styles.skeleton}>
                        <div className={styles.skeletonLine} />
                        <div className={styles.skeletonLine} />
                        <div className={styles.skeletonLine} />
                        <div className={styles.skeletonAuthor} />
                    </div>
                ) : (
                    <>
                        <p className={styles.quoteText}>{quote?.text}</p>
                        <span className={styles.author}>{quote?.author}</span>
                    </>
                )}

                {apiSource && <span className={styles.source}>{apiSource}</span>}
            </div>
        </div>
    );
}
