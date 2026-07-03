"use client";

import Image from "next/image";
import Link from "next/link";
import posthog from "posthog-js";

export function Hero() {
  return (
    <section className="bg-surface pt-20 pb-12 px-6">
      <div className="max-w-[1440px] mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="text-5xl font-bold text-text-primary leading-tight mb-5">
            Job hunting is hard.
            <br />
            Your tools shouldn&apos;t be.
          </h1>
          <p className="text-base text-text-secondary leading-relaxed mb-8 max-w-xl mx-auto">
            JobPilot finds jobs that match your skills, researches companies for
            you, and helps you apply with confidence — all in one place.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              href="/login"
              className="bg-accent text-accent-foreground px-5 py-2.5 rounded-md text-sm font-medium hover:opacity-90 transition-opacity"
              onClick={() => posthog.capture("cta_clicked", { label: "Get Started", location: "hero" })}
            >
              Get Started
            </Link>
            <Link
              href="/login"
              className="bg-surface border border-border text-text-primary px-5 py-2.5 rounded-md text-sm font-medium hover:bg-surface-secondary transition-colors"
              onClick={() => posthog.capture("cta_clicked", { label: "Find Your First Match", location: "hero" })}
            >
              Find Your First Match
            </Link>
          </div>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="rounded-2xl border border-border shadow-lg overflow-hidden">
            <Image
              src="/images/dashboard-demo.png"
              alt="JobPilot Dashboard Preview"
              width={1200}
              height={720}
              className="w-full h-auto"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
