import { Link } from 'react-router-dom';

function NavBar() {
  return (
    <nav className="navbar">
      <Link to="/" className="nav-link">Главная</Link>
      <Link to="/favorites" className="nav-link">Избранное</Link>
      <Link to="/profile" className="nav-link">Профиль</Link>
    </nav>
  );
}

export default NavBar;