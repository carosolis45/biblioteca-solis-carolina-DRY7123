import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { crearStore } from './store/store';

// Renderiza un componente con Redux (store nuevo por prueba) y React Router.
export function renderConProviders(ui, { ruta = '/' } = {}) {
  const store = crearStore();
  const resultado = render(
    <Provider store={store}>
      <MemoryRouter
        initialEntries={[ruta]}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        {ui}
      </MemoryRouter>
    </Provider>
  );
  return { store, ...resultado };
}