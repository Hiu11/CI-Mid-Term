export default function MovieCard({ movie, active, onClick }) {
  return (
    <div
      className={`movie-card ${active ? "active-card" : ""}`}
      onClick={onClick}
    >
      <img src={movie.image} className="movie-img" />
      <p className="name">{movie.movieName}</p>
    </div>
  );
}
