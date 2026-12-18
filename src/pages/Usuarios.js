import { useState, useEffect, useCallback } from 'react';
import { obtenerUsuarios } from '../services/graphql';
import UsuarioCard from '../components/UsuarioCard';
import { Cargando, MensajeError } from '../components/Estado';

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState(null);
  const [error, setError] = useState(false);
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    let cancelado = false;
    setError(false);
    setUsuarios(null);

    obtenerUsuarios()
      .then((lista) => {
        if (!cancelado) {
          setUsuarios(lista);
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
  }, [intento]);

  const reintentar = useCallback(() => setIntento((actual) => actual + 1), []);

  if (error) {
    return (
      <MensajeError mensaje="Ocurrió un error al cargar los usuarios." onReintentar={reintentar} />
    );
  }

  if (usuarios === null) {
    return <Cargando mensaje="Cargando usuarios..." />;
  }

  return (
    <section>
      <h1 className="font-titulo text-3xl font-bold text-tinta">Usuarios y préstamos</h1>
      <p className="mb-6 text-gray-600">
        Usuarios de la biblioteca y los libros que han solicitado en préstamo.
      </p>
      <div className="space-y-4">
        {usuarios.map((usuario) => (
          <UsuarioCard key={usuario.id} usuario={usuario} />
        ))}
      </div>
    </section>
  );
}