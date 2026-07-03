import { cookies } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { createAuthActions } from "@insforge/sdk/ssr";
import { getPostHogClient } from "@/lib/posthog-server";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("insforge_code");
  const oauthError = request.nextUrl.searchParams.get("error");

  if (oauthError || !code) {
    if (oauthError) {
      console.error("[auth/callback] OAuth error:", oauthError);
    }
    const posthog = getPostHogClient();
    posthog.capture({ distinctId: "anonymous", event: "oauth_error", properties: { step: "callback", reason: oauthError ?? "missing_code" } });
    await posthog.shutdown();
    return NextResponse.redirect(new URL("/login?error=oauth_failed", request.url));
  }

  const cookieStore = await cookies();
  const codeVerifier = cookieStore.get("insforge_code_verifier")?.value;
  if (!codeVerifier) {
    console.error("[auth/callback] Missing code verifier");
    const posthog = getPostHogClient();
    posthog.capture({ distinctId: "anonymous", event: "oauth_error", properties: { step: "callback", reason: "missing_verifier" } });
    await posthog.shutdown();
    return NextResponse.redirect(new URL("/login?error=missing_verifier", request.url));
  }

  const response = NextResponse.redirect(new URL("/dashboard", request.url));
  const auth = createAuthActions({
    requestCookies: request.cookies,
    responseCookies: response.cookies,
  });

  const { data, error } = await auth.exchangeOAuthCode(code, codeVerifier);
  if (error || !data) {
    console.error("[auth/callback] Code exchange failed:", error);
    const posthog = getPostHogClient();
    posthog.capture({ distinctId: "anonymous", event: "oauth_error", properties: { step: "exchange" } });
    await posthog.shutdown();
    return NextResponse.redirect(new URL("/login?error=exchange_failed", request.url));
  }

  const posthog = getPostHogClient();
  posthog.capture({
    distinctId: data.user?.id ?? "anonymous",
    event: "user_signed_in",
    properties: { provider: "oauth" },
  });
  posthog.identify({ distinctId: data.user?.id ?? "anonymous", properties: { email: data.user?.email } });
  await posthog.shutdown();

  response.cookies.delete("insforge_code_verifier");

  return response;
}
