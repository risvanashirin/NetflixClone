import React, { useContext } from "react";
import { WatchlistContext } from "../../context/WatchlistContext";
import { Link } from "react-router-dom";
import './Watchlist.css'

const Watchlist = () => {
  const { watchlist, removeFromWatchlist } = useContext(WatchlistContext);

  return (
    <div className="watchlist">
      <h2>My Watchlist</h2>

      
      {watchlist.length === 0 ? (
        <p className="empty-msg">No Movies Added</p>
      ) : (
        <div className="card-list">
          {watchlist.map((movie) => (
            <div key={movie.id} className="card">
              <Link to={`/player/${movie.id}`}>
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.backdrop_path}`}
                  alt=""
                />
              </Link>

              <p className="movie-title">{movie.original_title}</p>

              <button
                className="remove-btn"
                onClick={() => removeFromWatchlist(movie.id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Watchlist;