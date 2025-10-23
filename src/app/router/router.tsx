import { Layout } from 'app/layouts/Layout';
import { createBrowserRouter } from 'react-router-dom';
import { paths } from 'shared/constants/consts';
import { HomePage } from 'pages/index';

export const router = () =>
  createBrowserRouter([
    {
      path: paths.home,
      element: <Layout />,
      children: [
        {
          path: paths.home,
          element: <HomePage />,
        },
      ],
    },
  ]);
