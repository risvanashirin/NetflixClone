import React, { useEffect, useState, useContext } from 'react'
import './MovieDetail.css'
import { useParams } from 'react-router-dom'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import play_icon from '../../assets/play_icon.png'
import Netflix_spinner from '../../assets/netflix_spinner.gif'
import { WatchlistContext } from '../../context/WatchlistContext'
import { useNavigate } from 'react-router-dom'
const MovieDetail = () => {

  const { id } = useParams()
  const navigate = useNavigate()
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)   

  const { addToWatchlist } = useContext(WatchlistContext)

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjYzMxZGM4OTlmNjY3ODYzMWU4ZWE3NTg2MmQ5MmM4NCIsIm5iZiI6MTc3NjY4Mzc1MS4zNjMwMDAyLCJzdWIiOiI2OWU2MGFlNzJjYzNjZjFhMzcyNWJmNTYiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.Bp7L6xoT8dqaWonRWnTwHpjMUNEYv8_I2p1zWMR6K04' 
    }
  }

  //  MOVIE DETAILS
  useEffect(() => {
    setLoading(true)

    fetch(`https://api.themoviedb.org/3/movie/${id}?language=en-US`, options)
      .then(res => res.json())
      .then(res => {
        setMovie(res)
        setLoading(false)  
      })
      .catch(err => console.log(err))

  }, [id])


  //  SPINNER UI
  if (loading) {
    return (
      <div className="loading-spinner">
        <img src={Netflix_spinner} alt="loading..." />
      </div>
    )
  }

  return (
    <div className="movie-detail">

      <Navbar />

      <div className="movie-detail-container">

        <img
          className="detail-poster"
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />

        <div className="detail-info">

          <h1>{movie.title}</h1>

          <div className="detail-stats">
            <span className="stat-item">
              {movie.release_date?.split('-')[0]}
            </span>

            <span className="stat-item">
              {movie.vote_average} ⭐
            </span>

            <span className="stat-item">
              {movie.runtime} min
            </span>
          </div>

          <p>{movie.overview}</p>

          <div className="detail-btns">

            <button
              className="btn play-btn"
              onClick={() => navigate(`/player/${id}`)}
            >
              <img src={play_icon} alt="" />
              Play
            </button>

            <button
              className="btn watchlist-btn"
              onClick={() => addToWatchlist(movie)}
            >
              + Watchlist
            </button>

          </div>

        </div>
      </div>


      <Footer />

    </div>
  )
}

export default MovieDetail