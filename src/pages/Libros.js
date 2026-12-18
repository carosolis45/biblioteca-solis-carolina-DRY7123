import { useState, useEffect, useCallback } from 'react';
import { obtenerGeneros, obtenerLibros } from '../services/librosRest';
import LibroCard from '../components/LibroCard';
import { Cargando, MensajeError } from '../components/Estado';

export default function Libros() {
  const [generos, setGeneros] = useState([]);
  const [genero, setGenero] = useState('');
  const [resultado, setResultado] = useState(null);
  const [error, setError] = useState(false);
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    let cancelado = false;
    setError(false);
    setResultado(null);

    Promise.all([obtenerGeneros(), obtenerLibros(genero)])
      .then(([listaGeneros, datos]) => {
        if (!cancelado) {
          setGeneros(listaGeneros);
          setResultado(datos);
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
  }, [genero, intento]);

  const reintentar = useCallback(() => setIntento((actual) => actual + 1), []);

  if (error) {
    return (
      <MensajeError mensaje="Ocurrió un error al cargar los libros." onReintentar={reintentar} />
    );
  }

  if (resultado === null) {
    return <Cargando mensaje="Cargando libros..." />;
  }

  return (
    <section>
      {/* Banner con imagen */}
      <div className="relative mb-6 h-48 overflow-hidden rounded-lg shadow">
        <img
          src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1200&q=80"
          alt="Biblioteca"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black/40">
          <h1 className="font-titulo text-4xl font-bold text-papel">
            📚 Catálogo de libros
          </h1>
        </div>
      </div>

      <p className="mb-6 text-gray-600">
        Consulta la disponibilidad de copias y quién tiene cada libro. Se muestran hasta 10 libros
        por género.
      </p>

      <label className="mb-2 flex max-w-xs flex-col gap-1 text-sm font-medium text-tinta">
        Filtrar por género
        <select
          value={genero}
          onChange={(evento) => setGenero(evento.target.value)}
          className="rounded border border-orange-300 bg-white px-3 py-2 text-base"
        >
          <option value="">Todos los géneros</option>
          {generos.map((item) => (
            <option key={item.nombre} value={item.nombre}>
              {item.nombre}
            </option>
          ))}
        </select>
      </label>

      <p className="mb-4 text-sm text-gray-600" data-cy="resumen">
        Mostrando {resultado.mostrados} de {resultado.total} libros
      </p>

      {resultado.libros.length === 0 ? (
        <p className="py-8 text-center text-gray-500">No hay libros para este género.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {resultado.libros.map((libro) => (
            <LibroCard key={libro.id} libro={libro} />
          ))}
        </div>
      )}
    </section>
  );
}