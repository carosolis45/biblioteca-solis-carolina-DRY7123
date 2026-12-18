import { formatearFecha } from '../utils/fechas';

export default function UsuarioCard({ usuario }) {
  const { nombre, email, prestamos } = usuario;
  const activos = prestamos.filter((prestamo) => prestamo.estado === 'activo').length;

  return (
    <article className="rounded-lg border border-orange-200 bg-white p-4 shadow-sm" data-cy="usuario-card">
      <header className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h3 className="font-titulo text-lg font-bold text-tinta">{nombre}</h3>
          <p className="text-sm text-gray-500">{email}</p>
        </div>
        <span className="rounded-full bg-orange-100 px-3 py-0.5 text-xs font-semibold text-lomo">
          {activos} {activos === 1 ? 'préstamo activo' : 'préstamos activos'}
        </span>
      </header>

      {prestamos.length === 0 ? (
        <p className="text-sm text-gray-500">Sin préstamos registrados.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-gray-600">
              <tr>
                <th className="py-1 pr-3">Título</th>
                <th className="py-1 pr-3">Autor</th>
                <th className="py-1 pr-3">ISBN</th>
                <th className="py-1 pr-3">Préstamo</th>
                <th className="py-1 pr-3">Devolución</th>
                <th className="py-1">Estado</th>
              </tr>
            </thead>
            <tbody>
              {prestamos.map((prestamo) => (
                <tr key={prestamo.id} className="border-t border-orange-100">
                  <td className="py-1 pr-3 font-medium">{prestamo.libro.titulo}</td>
                  <td className="py-1 pr-3">{prestamo.libro.autor}</td>
                  <td className="py-1 pr-3">{prestamo.libro.isbn}</td>
                  <td className="py-1 pr-3">{formatearFecha(prestamo.fechaPrestamo)}</td>
                  <td className="py-1 pr-3">{formatearFecha(prestamo.fechaDevolucion)}</td>
                  <td className="py-1">
                    <span
                      className={
                        prestamo.estado === 'activo'
                          ? 'font-semibold text-lomo'
                          : 'font-semibold text-musgo'
                      }
                    >
                      {prestamo.estado === 'activo' ? 'Prestado' : 'Devuelto'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </article>
  );
}