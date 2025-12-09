import { Link } from 'react-router-dom';

function Menu() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-danger mb-4">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">PAGINA WEB NAVIDAD</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><Link className="nav-link" to="/">Inicio</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/arboles">Diseños de Árboles</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/sucursales">Sucursales</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/recetas">Recetas</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Menu;