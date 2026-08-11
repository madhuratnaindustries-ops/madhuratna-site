import { getAuth, type Auth } from "firebase/auth";
import { app } from "./config";

function safeGetAuth(): Auth | null {
  try {
    return getAuth(app);
  } catch {
    // Firebase throws synchronously if the API key is missing/invalid —
    // e.g. before .env.local has been filled in (see ADMIN_SETUP.md).
    return null;
  }
}

// Never initialize during SSR: initializing here is only ever needed by
// client-side effects/handlers (sign-in, sign-out, auth state), and doing
// it on the server would crash the whole page render before those even run.
export const auth: Auth | null =
  typeof window === "undefined" ? null : safeGetAuth();
