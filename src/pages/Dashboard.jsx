import { useState, useEffect } from "react";
import axios from "axios";

export default function Dashboard() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:4000/movies")
      .then((res) => {
        console.log("API Response:", res.data);
        setMovies(res.data.result || []); // Safely handle undefined
      })
      .catch((err) => console.error("Error fetching movies:", err));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">🎬 Kannada Movies</h1>

      {movies.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {movies.map((movie) => (
            <div key={movie._id} className="bg-white shadow-lg rounded-xl p-4">
              <img
                src={movie.poster || "https://via.placeholder.com/150"}
                alt={movie.title}
                className="w-full h-64 object-cover rounded-lg mb-3"
              />
              <h2 className="text-xl font-semibold">{movie.title}</h2>
              <p className="text-gray-600">{movie.genre}</p>
              <p className="font-medium mt-2">Votes: {movie.voting}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-600">Loading movies...</p>
      )}
    </div>
  );
}
