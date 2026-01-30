"use client";

import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Row from '../components/Row';
import Modal from '../components/Modal';
import { movies } from '../data/mockData';

export default function Home() {
  const [selectedMovie, setSelectedMovie] = useState(null);

  const handleMovieClick = (movie) => {
    setSelectedMovie(movie);
  };

  const closeModal = () => {
    setSelectedMovie(null);
  };

  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Row
        title="NETFLIX ORIGINALS"
        movies={movies.netflixOriginals}
        isLargeRow
        onMovieClick={handleMovieClick}
      />
      <Row title="Trending Now" movies={movies.trending} onMovieClick={handleMovieClick} />
      <Row title="Action Movies" movies={movies.action} onMovieClick={handleMovieClick} />
      <Row title="Top Rated" movies={movies.trending} onMovieClick={handleMovieClick} />
      <Row title="Comedy Movies" movies={movies.action} onMovieClick={handleMovieClick} />

      {selectedMovie && <Modal movie={selectedMovie} onClose={closeModal} />}
    </div>
  );
}
