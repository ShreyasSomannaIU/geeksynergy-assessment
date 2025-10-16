export default function MovieList({ movies }) {
  return (
     <div className="p-6">
    <h1 className="text-3xl font-bold mb-6 text-center">🎬 Kannada Movie List</h1>

    {movies && movies.length > 0 ? (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {movies.map((movie) => (
          <div
            key={movie._id}
            className="bg-white shadow-lg rounded-2xl p-4 flex flex-col items-center"
          >
            <img
              src={movie.poster || "https://via.placeholder.com/200"}
              alt={movie.title}
              className="w-40 h-56 object-cover rounded-lg mb-4"
            />
            <h2 className="text-xl font-semibold mb-2">{movie.title}</h2>
            <p className="text-gray-600">Genre: {movie.genre}</p>
            <p className="text-gray-600">Language: {movie.language}</p>
            <p className="text-gray-800 font-semibold mt-2">
              🗳 Votes: {movie.voting}
            </p>
          </div>
        ))}
      </div>
    ) : (
      <p className="text-center text-gray-600 text-lg">Loading movies...</p>
    )}
  </div>
  );
}
