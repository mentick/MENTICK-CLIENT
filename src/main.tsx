import { sentryRootOptions } from "@app/sentry";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "@app/App";
import { QueryProvider } from "@app/providers/query-provider";

createRoot(document.getElementById("root")!, sentryRootOptions).render(
  <StrictMode>
    <QueryProvider>
      <App />
    </QueryProvider>
  </StrictMode>,
);
