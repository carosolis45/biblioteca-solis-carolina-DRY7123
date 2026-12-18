import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Libros from '../pages/Libros';

test('debe cargar los libros desde la API REST mock', async () => {
  render(
    <MemoryRouter>
      <Libros />
    </MemoryRouter>
  );

  await waitFor(() => {
    expect(screen.getByText('Don Quijote de la Mancha')).toBeInTheDocument();
  });

  expect(screen.getByText('Cien años de soledad')).toBeInTheDocument();
});

test('debe filtrar los libros por género', async () => {
  render(
    <MemoryRouter>
      <Libros />
    </MemoryRouter>
  );

  await waitFor(() => {
    expect(screen.getByText('Don Quijote de la Mancha')).toBeInTheDocument();
  });

  const select = screen.getByLabelText(/filtrar por género/i);
  userEvent.selectOptions(select, 'Ciencia ficción');

  await waitFor(() => {
    expect(screen.getByText('Fahrenheit 451')).toBeInTheDocument();
  });
});