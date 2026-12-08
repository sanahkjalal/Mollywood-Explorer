
import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import Navbar from '../components/Navbar'

function MovieDetails() {

  const { id } = useParams()

  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {

    const fetchMovieDetails = async () => {

      setLoading(true)
      setError('')

      try {

        const response = await fetch(
          `https://www.omdbapi.com/?i=${id}&plot=full&apikey=af55e318`
        )

        const data = await response.json()

        if (data.Response === 'True') {
          setMovie(data)
        } else {
          setError(data.Error || 'Movie details not found.')
        }

      } catch (err) {
        setError('Unable to load movie details. Please try again.')
      }

      setLoading(false)
    }

    fetchMovieDetails()

  }, [id])

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="details-message">
          Loading movie details...
        </div>
      </>
    )
  }

  if (error) {
    return (
      <>
        <Navbar />
        <div className="details-message">
          <h2>{error}</h2>
          <Link to="/" className="back-btn">
            ← Back to Home
          </Link>
        </div>
      </>
    )
  }

  return (
    <div>

      <Navbar />

      <section className="details-container">

        <Link to="/" className="back-btn">
          ← Back to Movies
        </Link>

        <div className="details-content">

          {/* Movie Poster */}

          <div className="details-poster">
            <img
              src={
                movie.Poster !== 'N/A'
                  ? movie.Poster
                  : 'https://placehold.co/400x600/350D1B/F5EBDD?text=No+Poster'
              }
              alt={movie.Title}
            />
          </div>

          {/* Movie Information */}

          <div className="details-info">

            <span className="details-tag">
              MOLLYWOOD EXPLORER
            </span>

            <h1>{movie.Title}</h1>

            <p className="details-meta">
              {movie.Year} <span>•</span>
              {movie.Runtime} <span>•</span>
              {movie.Rated}
            </p>

            <div className="details-rating">
              ⭐ IMDb Rating: {movie.imdbRating}
              <span> / 10</span>
            </div>

            <div className="details-item">
              <h3>Plot</h3>
              <p>{movie.Plot}</p>
            </div>

            <div className="details-item">
              <h3>Genre</h3>
              <p>{movie.Genre}</p>
            </div>

            <div className="details-item">
              <h3>Director</h3>
              <p>{movie.Director}</p>
            </div>

            <div className="details-item">
              <h3>Cast</h3>
              <p>{movie.Actors}</p>
            </div>

            <div className="details-item">
              <h3>Language</h3>
              <p>{movie.Language}</p>
            </div>

            <div className="details-item">
              <h3>Released</h3>
              <p>{movie.Released}</p>
            </div>

          </div>

        </div>

      </section>

    </div>
  )
}

export default MovieDetails
