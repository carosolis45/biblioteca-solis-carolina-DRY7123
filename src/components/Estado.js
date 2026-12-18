export function Cargando({ mensaje }) {
  return (
    <p role="status" className="py-12 text-center text-lg text-lomo">
      {mensaje}
    </p>
  );
}

export function MensajeError({ mensaje, onReintentar }) {
  return (
    <div role="alert" className="mx-auto my-12 max-w-md rounded-lg border border-red-300 bg-red-50 p-6 text-center text-red-800">
      <p>{mensaje}</p>
      {onReintentar && (
        <button
          type="button"
          onClick={onReintentar}
          className="mt-4 rounded bg-lomo px-4 py-2 text-white hover:bg-orange-900"
        >
          Reintentar
        </button>
      )}
    </div>
  );
}