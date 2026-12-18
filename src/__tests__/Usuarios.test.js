import { screen, waitFor } from '@testing-library/react';
import { renderConProviders } from '../testUtils';
import Usuarios from '../pages/Usuarios';

test('debe cargar los usuarios con sus préstamos desde GraphQL', async () => {
  renderConProviders(<Usuarios />);

  await waitFor(() => {
    expect(screen.getByText('Camila Rojas')).toBeInTheDocument();
  });

  expect(screen.getByText('Diego Fuentes')).toBeInTheDocument();
  expect(screen.getByText('Valentina Soto')).toBeInTheDocument();
});