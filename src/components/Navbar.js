import { NavLink } from 'react-router-dom';

const claseEnlace = ({ isActive }) =>
  `rounded px-3 py-1 font-medium transition-colors ${
    isActive ? 'bg-papel text-lomo' : 'text-papel hover:bg-orange-900'
  }`;

export default function Navbar() {
  return (
    <header className="bg-lomo shadow">
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-3"
      >
        <span className="font-titulo text-xl font-bold text-papel">📚 Lecturas para Todos</span>
        <div className="flex gap-2">
          <NavLink to="/" end className={claseEnlace}>
            Libros
          </NavLink>
          <NavLink to="/usuarios" className={claseEnlace}>
            Usuarios
          </NavLink>
        </div>
      </nav>
    </header>
  );
}