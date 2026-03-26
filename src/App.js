import React, { useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate, Routes, Route } from "react-router-dom";
import MovieDetails from "./MovieDetails";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const navigate = useNavigate();

  const API_KEY = "1c38d2ed";

  const searchMovies = async () => {
    setLoading(true);
    setSearched(true);   // ✅ mark that search happened

    const res = await axios.get(
      `https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`
    );

    setMovies(res.data.Search || []);
    setLoading(false);
  };

  return (
    <Routes>
      {/* HOME PAGE */}
      <Route
        path="/"
        element={
          <div className="container text-center mt-4">
            <h2 className="mb-4">Movie Search App 🎬</h2>

            <input
              className="form-control my-3 p-3"
              style={{ borderRadius: "30px" }}
              placeholder="Search for movies..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />

            <button className="btn btn-primary" onClick={searchMovies}>
              Search
            </button>

            {/* Loading Spinner */}
            {loading && (
              <div className="spinner-border text-primary mt-3"></div>
            )}

            {/* No Results */}
            {!loading && searched && movies.length === 0 && (
              <p className="mt-3 text-danger">No results found 😢</p>
            )}

            {/* Movies List */}
            <div className="row mt-4">
              {movies.map((movie) => (
                <div className="col-md-3 mb-4" key={movie.imdbID}>
                 <div
                    className="card text-center"
                    onClick={() => navigate(`/movie/${movie.imdbID}`)}
                    style={{ cursor: "pointer", borderRadius: "10px", overflow: "hidden" }}
                  >
                    <img
                      src={
                        movie.Poster !== "N/A"
                          ? movie.Poster
                          : "https://via.placeholder.com/400"
                      }
                      className="card-img-top"
                      alt={movie.Title}
                    />
                    <div className="card-body">
                      <h6>{movie.Title}</h6>
                      <p>{movie.Year}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        }
      />

      {/* MOVIE DETAILS PAGE */}
      <Route path="/movie/:id" element={<MovieDetails />} />
    </Routes>
  );
}

export default App;