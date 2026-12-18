import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Usuarios from '../pages/Usuarios';

test('debe cargar los usuarios con sus préstamos desde GraphQL', async () => {
  render(
    <MemoryRouter>
      <Usuarios />
    </MemoryRouter>
  );

  await waitFor(() => {
    expect(screen.getByText('Camila Rojas')).toBeInTheDocument();
  });

  expect(screen.getByText('Diego Fuentes')).toBeInTheDocument();
  expect(screen.getByText('Valentina Soto')).toBeInTheDocument();
});