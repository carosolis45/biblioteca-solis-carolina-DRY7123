import { Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Libros from './pages/Libros';
import Usuarios from './pages/Usuarios';

export function NoEncontrada() {
  return (
    <div className="py-16 text-center">
      <h1 className="font-titulo text-5xl font-bold text-lomo">404</h1>
      <p className="my-4 text-lg">Página no encontrada</p>
      <Link to="/" className="text-lomo underline">
        Volver al catálogo
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-papel text-tinta">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-8">
        <Routes>
          <Route path="/" element={<Libros />} />
          <Route path="/usuarios" element={<Usuarios />} />
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
      </main>
    </div>
  );
}
