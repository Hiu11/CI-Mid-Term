export default function Explore({ movie }) {
  return (
    <section className="explore">
      <h2 className="title">Explore</h2>
      <p className="sub">What are you gonna watch today ?</p>

      <div className="banner">
        <img src={movie.image} className="banner-img" />

        <div className="banner-info">
          <h3>{movie.movieName}</h3>
          <p>{movie.description}</p>
        </div>
      </div>
    </section>
  );
}
