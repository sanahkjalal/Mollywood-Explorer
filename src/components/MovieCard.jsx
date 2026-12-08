
import React from 'react'
import { Link } from 'react-router-dom'

function MovieCard({ movie }) {
  return (
    <div className="movie-card">

      <Link to={`/movie/${movie.id}`}>
        <div className="movie-poster">

          <img
            src={movie.poster}
            alt={movie.title}
          />

          <div className="poster-overlay">
            <span>View Details →</span>
          </div>

        </div>
      </Link>

      <div className="movie-info">

        <h5>{movie.title}</h5>

        <div className="movie-meta">
          <span>{movie.year}</span>
          <span>⭐ {movie.rating}</span>
        </div>

        <p>{movie.genre}</p>

      </div>

    </div>
  )
}

export default MovieCard
