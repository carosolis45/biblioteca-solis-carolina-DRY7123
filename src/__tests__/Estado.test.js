import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Cargando, MensajeError } from '../components/Estado';

test('Cargando debe mostrar el mensaje', () => {
  render(<Cargando mensaje="Cargando libros..." />);
  expect(screen.getByText('Cargando libros...')).toBeInTheDocument();
});

test('MensajeError debe mostrar el mensaje y el botón de reintentar', () => {
  const onReintentar = jest.fn();
  render(<MensajeError mensaje="Ocurrió un error" onReintentar={onReintentar} />);
  expect(screen.getByText('Ocurrió un error')).toBeInTheDocument();
  userEvent.click(screen.getByRole('button', { name: /reintentar/i }));
  expect(onReintentar).toHaveBeenCalledTimes(1);
});