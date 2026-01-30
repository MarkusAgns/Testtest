"use client";
import React from 'react';
import styles from './MovieCard.module.css';

export default function MovieCard({ movie, isLargeRow, onClick }) {
    const base_url = "https://image.tmdb.org/t/p/original/";
    // Fallback if no images
    const imagePath = isLargeRow ? movie.poster_path : (movie.backdrop_path || movie.poster_path);

    if (!imagePath) return null;

    return (
        <div
            className={`${styles.card} ${isLargeRow && styles.cardLarge}`}
            onClick={() => onClick && onClick(movie)}
        >
            <img
                className={styles.image}
                src={`${base_url}${imagePath}`}
                alt={movie.name}
            />
            <div className={styles.overlay}>
                <div className={styles.title}>{movie.name || movie.title}</div>
            </div>
        </div>
    );
}
