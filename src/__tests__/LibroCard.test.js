import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import LibroCard from '../components/LibroCard';

const libroMock = {
  id: 'l14',
  titulo: '1984',
  autor: 'George Orwell',
  isbn: '978-956-1382-6-4',
  genero: 'Ciencia ficción',
  copiasTotales: 4,
  copiasPrestadas: 1,
  copiasDisponibles: 3,
};

test('debe mostrar la información del libro', () => {
  render(
    <MemoryRouter>
      <LibroCard libro={libroMock} />
    </MemoryRouter>
  );

  expect(screen.getByText('1984')).toBeInTheDocument();
  expect(screen.getByText('George Orwell')).toBeInTheDocument();
  expect(screen.getByText(/1 prestadas/)).toBeInTheDocument();
  expect(screen.getByText(/3 disponibles/)).toBeInTheDocument();
});

test('debe mostrar los prestatarios al hacer clic en "Ver préstamos actuales"', async () => {
  render(
    <MemoryRouter>
      <LibroCard libro={libroMock} />
    </MemoryRouter>
  );

  const boton = screen.getByRole('button', { name: /ver préstamos actuales/i });
  userEvent.click(boton);

  await waitFor(() => {
    expect(screen.getByText(/Camila Rojas/)).toBeInTheDocument();
  });
});