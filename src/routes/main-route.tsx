import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/main-layout";
import { Board } from "../pages/board";
import Login from "../pages/login";

export const mainRoute = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Board /> },
    ],
  },
  {
    path: "/login",
    element: <Login />,
  },
]);
