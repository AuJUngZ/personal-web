import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { ThemeProvider } from "@/components/theme-provider";
import App from "./App.jsx";

export function renderHome() {
  return renderToString(
    <StrictMode>
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <StaticRouter location="/">
          <App />
        </StaticRouter>
      </ThemeProvider>
      {null}
    </StrictMode>
  );
}
