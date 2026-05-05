import { createBrowserRouter } from "react-router-dom";
import { Home } from "./pages/Home";
import { Contacs } from "./pages/Contacs";
import { CustomLayout } from "./provider/Layout";
import { Products } from "./pages/Products";
import { Cart } from "./pages/Cart";

import { ProductDetail } from "./pages/ProductDetail";

export const router = createBrowserRouter([
  {
    element: <CustomLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "contacts",
        element: <Contacs />,
      },
      {
        path: "products",
        element: <Products />,
      },
      {
        path: "/products/:id",
        element: <ProductDetail />,
      },

      {
        path: "cart",
        element: <Cart />,
      },
    ],
  },
]);
