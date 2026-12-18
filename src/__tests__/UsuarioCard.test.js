import { render, screen } from '@testing-library/react';
import UsuarioCard from '../components/UsuarioCard';

const usuarioMock = {
  id: 'u1',
  nombre: 'Camila Rojas',
  email: 'camila.rojas@correo.cl',
  prestamos: [
    {
      id: 'p01',
      fechaPrestamo: '2026-01-10',
      fechaDevolucion: '2026-01-24',
      estado: 'devuelto',
      libro: {
        id: 'l01',
        titulo: 'Don Quijote de la Mancha',
        autor: 'Miguel de Cervantes',
        isbn: '978-956-1213-2-1',
      },
    },
  ],
};

test('debe mostrar el nombre y email del usuario', () => {
  render(<UsuarioCard usuario={usuarioMock} />);
  expect(screen.getByText('Camila Rojas')).toBeInTheDocument();
  expect(screen.getByText('camila.rojas@correo.cl')).toBeInTheDocument();
});

test('debe mostrar los libros prestados del usuario', () => {
  render(<UsuarioCard usuario={usuarioMock} />);
  expect(screen.getByText('Don Quijote de la Mancha')).toBeInTheDocument();
  expect(screen.getByText('10-01-2026')).toBeInTheDocument();
});