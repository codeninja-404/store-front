import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import { Toaster } from "react-hot-toast";
import { Provider } from "react-redux";
import { RouterProvider } from "react-router-dom";
import { PersistGate } from "redux-persist/integration/react";
import ApiProvider from "./context/ApiProvider";
import "./index.css";
import { router } from "./router/router";
import { persistor, store } from "./services/store";
// import AppInitializer from "./layout/AppInitializer";

createRoot(document.getElementById("root")).render(
  <HelmetProvider>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <ApiProvider>
          {/* <AppInitializer> */}
          <RouterProvider router={router} />
          {/* </AppInitializer> */}
        </ApiProvider>
        <Toaster />
      </PersistGate>
    </Provider>
  </HelmetProvider>
);
