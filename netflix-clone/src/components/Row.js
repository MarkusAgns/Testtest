"use client";
import React from 'react';
import styles from './Row.module.css';
import MovieCard from './MovieCard';

export default function Row({ title, movies, isLargeRow = false, onMovieClick }) {
    const base_url = "https://image.tmdb.org/t/p/original/";

    return (
        <div className={styles.row}>
            <h2>{title}</h2>
            <div className={styles.row_posters}>
                {movies && movies.map(movie => (
                    <MovieCard
                        key={movie.id}
                        movie={movie}
                        isLargeRow={isLargeRow}
                        onClick={onMovieClick}
                    />
                ))}
            </div>
        </div>
    );
}
