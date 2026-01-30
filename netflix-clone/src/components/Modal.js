"use client";
import React from 'react';
import styles from './Modal.module.css';

export default function Modal({ movie, onClose }) {
    if (!movie) return null;

    return (
        <div className={styles.backdrop} onClick={onClose}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
                <button className={styles.closeButton} onClick={onClose}>X</button>
                <div
                    className={styles.banner}
                    style={{
                        backgroundSize: "cover",
                        backgroundImage: `url("https://image.tmdb.org/t/p/original/${movie.backdrop_path || movie.poster_path}")`,
                        backgroundPosition: "center center",
                    }}
                />
                <div className={styles.content}>
                    <h2>{movie.name || movie.title}</h2>
                    <p>{movie.overview}</p>
                    <div className={styles.buttons}>
                        <button className={styles.button}>Play</button>
                        <button className={styles.button}>My List</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
