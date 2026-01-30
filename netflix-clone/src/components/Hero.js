"use client";

import React, { useEffect, useState } from 'react';
import styles from './Hero.module.css';
import { movies } from '../data/mockData';

export default function Hero() {
    const [movie, setMovie] = useState(null);

    useEffect(() => {
        // Select a random movie from trending
        const randomMovie = movies.trending[Math.floor(Math.random() * movies.trending.length)];
        setMovie(randomMovie);
    }, []);

    const truncate = (string, n) => {
        return string?.length > n ? string.substr(0, n - 1) + '...' : string;
    };

    if (!movie) return <header className={styles.header}></header>;

    return (
        <header
            className={styles.header}
            style={{
                backgroundSize: "cover",
                backgroundImage: `url("${movie.backdrop_path}")`,
                backgroundPosition: "center center",
            }}
        >
            <div className={styles.contents}>
                <h1 className={styles.title}>
                    {movie.name || movie.title || movie.original_name}
                </h1>
                <div className={styles.buttons}>
                    <button className={styles.button}>Play</button>
                    <button className={styles.button}>My List</button>
                </div>
                <h1 className={styles.description}>
                    {truncate(movie.overview, 150)}
                </h1>
            </div>
            <div className={styles.fadeBottom} />
        </header>
    );
}
