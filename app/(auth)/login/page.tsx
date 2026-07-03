import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { initiateOAuth } from "@/actions/auth";

export const metadata: Metadata = {
  title: "Sign in — Magnify",
};

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M17.64 9.205c0-.639-.057-1.252-.164-1.841H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
      <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" fill="#34A853"/>
      <path d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
      <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path fillRule="evenodd" clipRule="evenodd" d="M9 0C4.025 0 0 4.025 0 9c0 3.978 2.578 7.344 6.156 8.531.45.084.615-.196.615-.434 0-.214-.008-.781-.012-1.533-2.503.544-3.031-1.206-3.031-1.206-.409-1.04-1-1.318-1-1.318-.818-.559.062-.548.062-.548.903.063 1.379.928 1.379.928.803 1.375 2.107.978 2.62.747.082-.58.314-.978.572-1.203-1.999-.228-4.102-1-4.102-4.45 0-.983.35-1.787.928-2.418-.093-.228-.403-1.144.088-2.384 0 0 .756-.243 2.478.924A8.618 8.618 0 0 1 9 4.073c.766.003 1.537.103 2.257.303 1.72-1.167 2.475-.924 2.475-.924.493 1.24.183 2.156.09 2.384.578.631.926 1.435.926 2.418 0 3.459-2.107 4.22-4.113 4.443.323.279.612.83.612 1.672 0 1.207-.011 2.18-.011 2.476 0 .24.162.522.619.433C15.425 16.34 18 12.978 18 9c0-4.975-4.025-9-9-9z" fill="#131316"/>
    </svg>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <Link href="/" className="flex items-center justify-center mb-8">
          <Image src="/logo.png" alt="Magnify" width={48} height={48} />
        </Link>

        <div className="bg-surface border border-border rounded-2xl p-8 shadow-sm">
          <h1 className="text-[22px] font-semibold text-text-primary text-center mb-1">
            Welcome back
          </h1>
          <p className="text-sm text-text-secondary text-center mb-8">
            Sign in to continue to Magnify
          </p>

          <div className="flex flex-col gap-3">
            <form action={initiateOAuth}>
              <input type="hidden" name="provider" value="google" />
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-3 px-4 py-2.5 bg-surface border border-border rounded-md text-sm font-medium text-text-primary hover:bg-surface-secondary transition-colors cursor-pointer"
              >
                <GoogleIcon />
                Continue with Google
              </button>
            </form>

            <form action={initiateOAuth}>
              <input type="hidden" name="provider" value="github" />
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-3 px-4 py-2.5 bg-surface border border-border rounded-md text-sm font-medium text-text-primary hover:bg-surface-secondary transition-colors cursor-pointer"
              >
                <GitHubIcon />
                Continue with GitHub
              </button>
            </form>
          </div>
        </div>

        <p className="text-center text-xs text-text-muted mt-6">
          By signing in, you agree to our{" "}
          <span className="text-text-secondary">Terms of Service</span> and{" "}
          <span className="text-text-secondary">Privacy Policy</span>.
        </p>
      </div>
    </div>
  );
}
