import { authClient } from "./auth";

// Completes a returning managed sign-in before the app mounts. Imported first in main.tsx,
// so its top-level await finishes before the app module evaluates.
await authClient.managedAuth.handleRedirect();
