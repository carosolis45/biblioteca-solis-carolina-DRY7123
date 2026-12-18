import { useState, useEffect } from 'react';
import { obtenerPrestatariosLibro } from '../services/graphql';
import { formatearFecha } from '../utils/fechas';

// Muestra (vía GraphQL) los usuarios que tienen actualmente copias prestadas del libro.
export default function PrestatariosLibro({ libroId }) {
  const [prestamos, setPrestamos] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelado = false;
    obtenerPrestatariosLibro(libroId)
      .then((libro) => {
        if (!cancelado) {
          setPrestamos(libro ? libro.prestamos : []);
        }
      })
      .catch(() => {
        if (!cancelado) {
          setError(true);
        }
      });
    return () => {
      cancelado = true;
    };
  }, [libroId]);

  if (error) {
    return (
      <p role="alert" className="text-sm text-red-700">
        No se pudo consultar quién tiene el libro.
      </p>
    );
  }

  if (prestamos === null) {
    return <p role="status" className="text-sm text-gray-500">Consultando préstamos...</p>;
  }

  if (prestamos.length === 0) {
    return <p className="text-sm text-gray-500">Ninguna copia prestada actualmente.</p>;
  }

  return (
    <ul className="space-y-1 text-sm" data-cy="prestatarios">
      {prestamos.map((prestamo) => (
        <li key={prestamo.id} className="rounded bg-orange-50 px-2 py-1">
          <strong>{prestamo.usuario.nombre}</strong>
          <span className="text-gray-600">
            {' '}
            · prestado el {formatearFecha(prestamo.fechaPrestamo)} · devolver el{' '}
            {formatearFecha(prestamo.fechaDevolucion)}
          </span>
        </li>
      ))}
    </ul>
  );
}