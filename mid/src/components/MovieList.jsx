import MovieCard from "./MovieCard";

export default function MovieList({ movies, current, onSelect }) {
  return (
    <section className="new-release">
      <h2 className="title">New Release</h2>

      <div className="movie-list">
        {movies.map((m) => (
          <MovieCard
            key={m.id}
            movie={m}
            active={current.id === m.id}
            onClick={() => onSelect(m)}
          />
        ))}
      </div>
    </section>
  );
}
