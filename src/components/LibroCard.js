import { useState } from 'react';
import PrestatariosLibro from './PrestatariosLibro';

const portadasPorGenero = {
  'Novela': 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=200&q=80',
  'Ciencia ficción': 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=200&q=80',
  'Misterio': 'https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d?w=200&q=80',
  'Fantasía': 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=200&q=80',
  'Historia': 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=200&q=80',
  'Poesía': 'https://images.unsplash.com/photo-1474932430478-367dbb6832c1?w=200&q=80',
};

export default function LibroCard({ libro }) {
  const [abierto, setAbierto] = useState(false);
  const { titulo, autor, isbn, genero, copiasTotales, copiasPrestadas, copiasDisponibles } = libro;

  const urlPortada = portadasPorGenero[genero] || 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=200&q=80';

  return (
    <article className="rounded-lg border border-orange-200 bg-white p-4 shadow-sm" data-cy="libro-card">
      <div className="flex gap-4">
        <img
          src={urlPortada}
          alt={`Portada de ${titulo}`}
          className="h-32 w-24 rounded object-cover shadow"
        />
        <div className="flex-1">
          <span className="inline-block rounded-full bg-musgo px-3 py-0.5 text-xs font-semibold text-white">
            {genero}
          </span>
          <h3 className="mt-2 font-titulo text-lg font-bold text-tinta">{titulo}</h3>
          <p className="text-gray-700">{autor}</p>
          <p className="text-sm text-gray-500">ISBN: {isbn}</p>
        </div>
      </div>

      <p className="mt-3 text-sm" data-cy="copias">
        <span className="font-semibold text-lomo">{copiasPrestadas} prestadas</span>
        {' · '}
        <span className={copiasDisponibles > 0 ? 'font-semibold text-musgo' : 'font-semibold text-red-700'}>
          {copiasDisponibles} disponibles
        </span>
        <span className="text-gray-500"> (de {copiasTotales})</span>
      </p>

      <button
        type="button"
        disabled={copiasPrestadas === 0}
        aria-expanded={abierto}
        onClick={() => setAbierto((actual) => !actual)}
        className="mt-3 rounded border border-lomo px-3 py-1 text-sm text-lomo hover:bg-orange-50 disabled:cursor-not-allowed disabled:border-gray-300 disabled:text-gray-400 disabled:hover:bg-transparent"
      >
        {abierto ? 'Ocultar préstamos' : 'Ver préstamos actuales'}
      </button>

      {abierto && (
        <div className="mt-3">
          <PrestatariosLibro libroId={libro.id} />
        </div>
      )}
    </article>
  );
}