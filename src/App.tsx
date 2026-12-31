import { createBrowserRouter } from 'react-router-dom';

import { Perfil } from './pages/perfil';
import { Home } from './pages/home';
import { Admin } from './pages/admin';
import { Login } from './pages/login';
import { Register } from './pages/register';
import { NotFound } from './pages/notfound';
import { Private } from './routes/Private';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/:username',
    element: <Perfil />,
  },
  {
    path: '/register',
    element: <Register />,
  },
  {
    path: '/admin',
    element: (
      <Private>
        <Admin />
      </Private>
    ),
  },
  {
    path: '*',
    element: <NotFound />,
  },
]);

export default router;
