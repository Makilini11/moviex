import React, { useState } from "react";
import "../styles.css";

export default function MovieCard({ movie, onMovieClick }) {
  const [clickCount, setClickCount] = useState(0);

  const handleError = (e) => {
    e.target.src = "/images/default.jpg";
  };

  const getRatingClass = (rating) => {
    if (rating >= 8) return "rating-good";
    if (rating >= 5 && rating < 8) return "rating-ok";
    return "rating-bad";
  };

  const handleCardClick = () => {
    const newCount = clickCount + 1;
    setClickCount(newCount);

    // parentக்கு movie id, title, newCount அனுப்புறோம்
    onMovieClick(movie, newCount);
  };

  return (
    <div className="movie-card" onClick={handleCardClick}>
      <img
        src={`/images/${movie.image}`}
        alt={movie.title}
        width="150"
        onError={handleError}
      />

      <h4 className="movie-card-title">{movie.title}</h4>
      <p className="movie-card-genre">Genre: {movie.genre}</p>

      <p className={`movie-card-rating ${getRatingClass(movie.rating)}`}>
        {movie.rating}
      </p>
    </div>
  );
}
