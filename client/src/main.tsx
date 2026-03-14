import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createHashRouter, RouterProvider } from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import App from "./App";
import { Provider } from "react-redux";
import { store } from "./app/store";
import { CreateFormPage } from "./pages/CreateFormPage";
import { FormViewPage } from "./pages/FormViewPage";
import { FormResponsesPage } from "./pages/FormResponsesPage";

const router = createHashRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "create",
        element: <CreateFormPage />,
      },
      {
        path: "forms/:id/fill",
        element: <FormViewPage />,
      },
      {
        path: "forms/:id/responses",
        element: <FormResponsesPage />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>
);
