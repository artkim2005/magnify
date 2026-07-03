"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createAuthActions } from "@insforge/sdk/ssr";
import { getPostHogClient } from "@/lib/posthog-server";

export async function initiateOAuth(formData: FormData) {
  const provider = formData.get("provider") as string;

  const cookieStore = await cookies();
  const auth = createAuthActions({ cookies: cookieStore });

  const { data, error } = await auth.signInWithOAuth(provider, {
    redirectTo: new URL("/api/auth/callback", process.env.NEXT_PUBLIC_APP_URL!).toString(),
    skipBrowserRedirect: true,
  });

  if (error || !data?.url || !data?.codeVerifier) {
    console.error("[actions/auth] OAuth init failed:", error);
    const posthog = getPostHogClient();
    posthog.capture({ distinctId: "anonymous", event: "oauth_error", properties: { provider, step: "init" } });
    await posthog.shutdown();
    redirect("/login?error=oauth_init_failed");
  }

  const posthog = getPostHogClient();
  posthog.capture({ distinctId: "anonymous", event: "oauth_initiated", properties: { provider } });
  await posthog.shutdown();

  cookieStore.set("insforge_code_verifier", data.codeVerifier, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 600,
  });

  redirect(data.url);
}
