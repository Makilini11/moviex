import React, { useState, useEffect } from "react";
import "../styles.css";
import MovieCard from "./MovieCard";

export default function MoviesGrid() {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [clickCounts, setClickCounts] = useState({});
  const [mostClicked, setMostClicked] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/movies.json");
        const data = await response.json();
        setMovies(data);
      } catch (error) {
        console.error("Error fetching movies:", error);
      }
    };

    fetchData();
  }, []);

  const handleMovieClick = (movie, count) => {
    // click count update பண்ணுறது
    setClickCounts((prev) => {
      const newCounts = { ...prev, [movie.id]: count };

      // அதிகம் click ஆன movie கண்டுபிடிக்கணும்
      const sorted = Object.entries(newCounts).sort((a, b) => b[1] - a[1]);
      const topMovieId = sorted[0][0];
      const topMovie = movies.find((m) => m.id === Number(topMovieId));
      const topCount = sorted[0][1];

      setMostClicked({ movie: topMovie, count: topCount });
      return newCounts;
    });
  };

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div>
        <input
          className="search-input"
          type="text"
          placeholder="Search movies..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Popup — அதிகம் clicked movie */}
      {mostClicked && (
        <div className="most-clicked-popup">
          🎬 Most clicked movie: <strong>{mostClicked.movie.title}</strong> (
          {mostClicked.count} clicks)
        </div>
      )}

      <div className="movies-grid">
        {filteredMovies.length > 0 ? (
          filteredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} onMovieClick={handleMovieClick} />
          ))
        ) : (
          <p>No movies found.</p>
        )}
      </div>
    </div>
  );
}
