
import { Layout } from 'app/layouts/Layout';
import { createBrowserRouter } from 'react-router-dom';

export const router = () =>
  createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
    {
      path: '/',
      element: <div>home page</div>,
    },
],
    },
  ]);