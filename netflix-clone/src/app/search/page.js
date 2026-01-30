"use client";
import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import styles from './Search.module.css';
import { movies } from '../../data/mockData';
import MovieCard from '../../components/MovieCard';
import Modal from '../../components/Modal';

export default function Search() {
    const [query, setQuery] = useState('');
    const [selectedMovie, setSelectedMovie] = useState(null);

    // Flatten all movies
    const allMovies = [
        ...movies.trending,
        ...movies.netflixOriginals,
        ...movies.action
    ];

    // Helper to remove duplicates if any
    const uniqueMovies = Array.from(new Set(allMovies.map(a => a.id)))
        .map(id => {
            return allMovies.find(a => a.id === id)
        });

    const filteredMovies = uniqueMovies.filter(movie =>
        (movie.name || movie.title || "").toLowerCase().includes(query.toLowerCase())
    );

    return (
        <div className={styles.searchPage}>
            <Navbar />
            <div className={styles.searchContainer}>
                <input
                    type="text"
                    className={styles.searchInput}
                    placeholder="Search for titles, people, genres"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />

                <div className={styles.resultsGrid}>
                    {filteredMovies.map(movie => (
                        <div key={movie.id} className={styles.gridItem}>
                            <MovieCard movie={movie} onClick={setSelectedMovie} />
                        </div>
                    ))}
                </div>
                {filteredMovies.length === 0 && (
                    <div className={styles.noResults}>
                        <p>Your search did not have any matches.</p>
                    </div>
                )}
            </div>
            {selectedMovie && <Modal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />}
        </div>
    );
}
