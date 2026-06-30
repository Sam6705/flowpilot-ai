import {
  createBrowserRouter,
} from "react-router-dom";

import RootLayout from "@/app/layouts/RootLayout";

import HomePage from "@/app/pages/HomePage";
import NotFoundPage from "@/app/pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/",

    element: <RootLayout />,

    children: [
      {
        index: true,
        element: <HomePage />,
      },
    ],

    errorElement: <NotFoundPage />,
  },
]);