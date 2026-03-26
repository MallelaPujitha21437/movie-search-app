import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState({});
  const [loading, setLoading] = useState(true);

  const API_KEY = "1c38d2ed";

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const res = await axios.get(
          `https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`
        );
        setMovie(res.data);
      } catch (error) {
        console.error("Error fetching movie:", error);
      }
      setLoading(false);
    };

    fetchMovie();
  }, [id]);

  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary"></div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      
      {/* 🔙 Back Button */}
      <button className="btn btn-secondary mb-3" onClick={() => navigate(-1)}>
        ⬅ Back
      </button>

      <div className="row">
        
        {/* Poster */}
        <div className="col-md-4">
          <img
            src={
              movie.Poster !== "N/A"
                ? movie.Poster
                : "https://via.placeholder.com/400"
            }
            alt={movie.Title}
            className="img-fluid rounded"
          />
        </div>

        {/* Details */}
        <div className="col-md-8 text-start">
          <h2>{movie.Title}</h2>
          <p><b>Year:</b> {movie.Year}</p>
          <p><b>Genre:</b> {movie.Genre}</p>
          <p><b>Actors:</b> {movie.Actors}</p>
          <p><b>Plot:</b> {movie.Plot}</p>

          {/* ⭐ Rating */}
          <p>
            <b>IMDb Rating:</b> ⭐ {movie.imdbRating}
          </p>

          {/* 🔗 IMDb Link */}
          <a
            href={`https://www.imdb.com/title/${movie.imdbID}`}
            target="_blank"
            rel="noreferrer"
            className="btn btn-warning"
          >
            View on IMDb
          </a>
        </div>

      </div>
    </div>
  );
}

export default MovieDetails;