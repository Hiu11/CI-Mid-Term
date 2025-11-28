export default function Header() {
  return (
    <header className="header">
      <h1 className="logo">Anonime</h1>

      <nav className="nav">
        <a className="active">Home</a>
        <a>List anime</a>
      </nav>

      <input className="search" placeholder="Search anime or movie" />
    </header>
  );
}
