import React from "react";
import { createRoot } from "react-dom/client";
import { ToastContainer } from "react-toastify";
import { AlertProvider } from "./context/AlertContext";
import { AuthProvider } from "./context/AuthContext";
import { PointProvider } from "./context/PointContext";
import { ReportsProvider } from "./context/ReportsContext";
import App from "./App";

const container = document.getElementById("root");
const root = createRoot(container!);
root.render(
  <React.StrictMode>
    <AuthProvider>
      <ReportsProvider>
        <PointProvider>
          <AlertProvider>
            <ToastContainer />
            <App />
          </AlertProvider>
        </PointProvider>
      </ReportsProvider>
    </AuthProvider>
  </React.StrictMode>,
);
