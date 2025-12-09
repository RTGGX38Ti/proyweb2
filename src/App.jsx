import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Menu from './Menu';
import Inicio from './Inicio';
import { Arboles, Sucursales, Recetas } from './Paginas';

function App() {
  return (
    <Router>
      <div className="min-vh-100 bg-light pb-5">
        <Menu />
        
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/arboles" element={<Arboles />} />
          <Route path="/sucursales" element={<Sucursales />} />
          <Route path="/recetas" element={<Recetas />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;