import { createBrowserRouter } from "react-router-dom";

import { ROUTES } from "constant/routes";
import Layout from "components/Layout";
import Home from "pages/Home";
import ErrorPage from "pages/ErrorPage";
import Partnership from "pages/Partnership";

const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    element: <Layout />,
    children: [
      {
        element: <Home />,
        index: true,
      },
      {
        element: <Partnership />,
        path: ROUTES.PARTNERSHIP,
      },
      {
        element: <ErrorPage inDevelopment={true} />,
        path: ROUTES.LOGIN,
      },
      {
        element: <ErrorPage inDevelopment={true} />,
        path: ROUTES.REGISTER,
      },
      {
        element: <ErrorPage inDevelopment={true} />,
        path: ROUTES.PROFILE,
      },
      {
        element: <ErrorPage inDevelopment={true} />,
        path: ROUTES.SHOP,
      },
      {
        element: <ErrorPage inDevelopment={true} />,
        path: ROUTES.CART,
      },
      {
        element: <ErrorPage inDevelopment={true} />,
        path: ROUTES.FAVORITES,
      },
      {
        element: <ErrorPage />,
        path: ROUTES.ERROR,
      },
    ],
  },
]);

export default router;
