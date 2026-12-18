import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderConProviders } from '../testUtils';
import Libros from '../pages/Libros';

test('debe cargar los libros desde la API REST mock', async () => {
  renderConProviders(<Libros />);

  await waitFor(() => {
    expect(screen.getByText('Don Quijote de la Mancha')).toBeInTheDocument();
  });

  expect(screen.getByText('Cien años de soledad')).toBeInTheDocument();
});

test('debe filtrar los libros por género', async () => {
  renderConProviders(<Libros />);

  await waitFor(() => {
    expect(screen.getByText('Don Quijote de la Mancha')).toBeInTheDocument();
  });

  const select = screen.getByLabelText(/filtrar por género/i);
  userEvent.selectOptions(select, 'Ciencia ficción');

  await waitFor(() => {
    expect(screen.getByText('Fahrenheit 451')).toBeInTheDocument();
  });
});