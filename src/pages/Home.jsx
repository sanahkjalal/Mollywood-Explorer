
import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import MovieCard from '../components/MovieCard'

function Home() {

  // Featured Malayalam Movies
 
const featuredMovies = [
  {
    id: 'tt3417422',
    title: 'Drishyam',
    year: '2013',
    rating: '8.4',
    genre: 'Thriller',
    poster: 'https://wallpapers.oneindia.com/ph-1024x768/2013/11/drishyam-wallpaper_138388591950.jpg'
  },
  {
    id: 'tt4679210',
    title: 'Premam',
    year: '2015',
    rating: '8.3',
    genre: 'Romance',
    poster: 'https://images.hindustantimes.com/rf/image_size_800x600/HT/p1/2015/07/06/Incoming/Pictures/1366406_Wallpaper2.jpg'
  },
  {
    id: 'tt3668162',
    title: 'Bangalore Days',
    year: '2014',
    rating: '8.3',
    genre: 'Drama',
    poster: 'https://www.zonkerala.com/movies/gallery/bangalore-days/bangalore-days-malayalam-movie-poster.jpg'
  },
  {
    id: 'tt9006564',
    title: '2018',
    year: '2023',
    rating: '8.3',
    genre: 'Drama',
    poster: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYPa556DgSO2foQgO39_Jmy-d_8ifEX9hJYHbI1-cB_Xc7yFDHUlWvn35s&s=10'
  },
  {
    id: 'tt26458038',
    title: 'Manjummel Boys',
    year: '2024',
    rating: '8.2',
    genre: 'Adventure',
    poster: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/6085e6192636849.65def29b9650b.jpg'
  },
  {
    id: 'tt26660021',
    title: 'Aavesham',
    year: '2024',
    rating: '7.8',
    genre: 'Action Comedy',
    poster: 'https://img1.hotstar.com/image/upload/f_auto/sources/r1/cms/prod/6579/1718971686579-h'
  }
]


  // Search States
  const [searchTerm, setSearchTerm] = useState('')
  const [movies, setMovies] = useState(featuredMovies)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [searched, setSearched] = useState(false)

  // Search Movies using OMDb API
  const searchMovies = async () => {

    if (!searchTerm.trim()) {
      setError('Please enter a movie name.')
      setMovies(featuredMovies)
      setSearched(false)
      return
    }

    setLoading(true)
    setError('')
    setMovies([])
    setSearched(true)

    try {

      const response = await fetch(
        `https://www.omdbapi.com/?s=${encodeURIComponent(searchTerm)}&type=movie&apikey=af55e318`
      )

      const data = await response.json()

      if (data.Response === 'True') {

        const results = data.Search.map((movie) => ({
          id: movie.imdbID,
          title: movie.Title,
          year: movie.Year,
          rating: '—',
          genre: 'Movie',
          poster: movie.Poster
        }))

        setMovies(results)

      } else {
        setMovies([])
        setError('No movies found. Try another title.')
      }

    } catch (err) {
      setMovies([])
      setError('Something went wrong. Please try again.')
    }

    setLoading(false)
  }

  // Reset Search
  const showFeaturedMovies = () => {
    setSearchTerm('')
    setMovies(featuredMovies)
    setError('')
    setSearched(false)
  }

  return (
    <div>

      <Navbar />

      {/* Hero Section */}

      <section className="hero-section">
        <div className="hero-overlay">

          <div className="container hero-content">

            <span className="hero-tag">
              THE WORLD OF MALAYALAM CINEMA
            </span>

            <h1>
              Discover the Magic of
              <br />
              <span>Mollywood.</span>
            </h1>

            <p>
              From timeless classics to modern blockbusters,
              explore the stories that make Malayalam cinema special.
            </p>

            <a href="#movies" className="explore-btn">
              Explore Movies ↓
            </a>

          </div>

        </div>
      </section>

      {/* Movie Section */}

      <section className="movie-section container" id="movies">

        <div className="section-heading">

          <span className="section-tag">
            {searched ? 'SEARCH RESULTS' : 'HANDPICKED FOR YOU'}
          </span>

          <h2>
            {searched ? 'Find Your Favourite Movies' : 'Featured Malayalam Movies'}
          </h2>

          <p>
            {searched
              ? 'Explore movies from the OMDb database.'
              : 'Stories that captured millions of hearts.'}
          </p>

        </div>

        {/* Search Bar */}

        <div className="movie-search">

          <input
            type="text"
            placeholder="Search movies... e.g. Drishyam"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') searchMovies()
            }}
          />

          <button onClick={searchMovies}>
            Search
          </button>

          {searched && (
            <button
              className="reset-search-btn"
              onClick={showFeaturedMovies}
            >
              Clear
            </button>
          )}

        </div>

        {/* Loading */}

        {loading && (
          <p className="search-message">
            Searching movies...
          </p>
        )}

        {/* Error */}

        {error && (
          <p className="search-error">
            {error}
          </p>
        )}

        {/* Movie Cards */}

        {!loading && movies.length > 0 && (
          <div className="movie-grid">

            {movies.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
              />
            ))}

          </div>
        )}

      </section>

    </div>
  )
}

export default Home
