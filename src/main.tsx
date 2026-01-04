import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App";
import Home from "./Pages/Home";
import Books from "./Pages/Books";
import ItemPage from "./Pages/ItemPage";
import Checkout from "./Components/Checkout";
import { CartProvider } from "./Context/CartContext";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <div>404 Not Found</div>,
    children: [
      { index: true, element: <Home /> },
      { path: "books", element: <Books /> },
      { path: "books/:bookId", element: <ItemPage /> },
      { path: "checkout", element: <Checkout /> }, // ✅ Fixad route
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
  </StrictMode>
);
