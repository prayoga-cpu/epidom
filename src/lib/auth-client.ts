"use client";

import { createAuthClient } from "better-auth/react";
import { emailOTPClient } from "better-auth/client/plugins";

// Create auth client for signIn, signOut, signUp operations
export const authClient = createAuthClient({
  baseURL:
    typeof window !== "undefined"
      ? window.location.origin
      : process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  // authClient.emailOtp.verifyEmail: the 6-digit code in the verification
  // email. The plugin's other calls answer 404 (see src/lib/auth.ts).
  plugins: [emailOTPClient()],
});

// Export auth operations
export const { signIn, signOut, signUp } = authClient;

/**
 * The session hooks live in ./session-client, which does not import
 * better-auth: the marketing site (header, trial links, pricing) only needs
 * them, and importing them from here put the whole auth client (~31 KB
 * compressed) on every page of the website. Re-exported for the app.
 */
export { useSession, useUser } from "./session-client";
export type { SessionData, SessionUser, UseSessionResult } from "./session-client";
