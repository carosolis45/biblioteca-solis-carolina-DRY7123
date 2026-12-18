// Convierte "2026-12-15" en "15-12-2026" sin depender de la zona horaria.
export const formatearFecha = (fechaIso) => {
  if (!fechaIso) {
    return '—';
  }
  const [anio, mes, dia] = fechaIso.split('-');
  return `${dia}-${mes}-${anio}`;
};