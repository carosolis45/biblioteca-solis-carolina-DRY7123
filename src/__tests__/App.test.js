import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';

test('navega entre Libros y Usuarios', async () => {
  render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
    </MemoryRouter>
  );

  const linkUsuarios = screen.getByRole('link', { name: 'Usuarios' });
  userEvent.click(linkUsuarios);

  expect(await screen.findByRole('heading', { name: /Usuarios/i })).toBeInTheDocument();
});

test('muestra la página 404 en rutas desconocidas', () => {
  render(
    <MemoryRouter
      initialEntries={['/no-existe']}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <App />
    </MemoryRouter>
  );

  expect(screen.getByText('404')).toBeInTheDocument();
});