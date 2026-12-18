import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderConProviders } from '../testUtils';
import App from '../App';

test('navega entre Libros y Usuarios', async () => {
  renderConProviders(<App />);

  const linkUsuarios = screen.getByRole('link', { name: 'Usuarios' });
  userEvent.click(linkUsuarios);

  expect(await screen.findByRole('heading', { name: /Usuarios/i })).toBeInTheDocument();
});

test('muestra la página 404 en rutas desconocidas', () => {
  renderConProviders(<App />, { ruta: '/no-existe' });

  expect(screen.getByText('404')).toBeInTheDocument();
});