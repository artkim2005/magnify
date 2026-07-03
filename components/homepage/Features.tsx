"use client";

import Image from "next/image";
import Link from "next/link";
import posthog from "posthog-js";

export function Features() {
  return (
    <>
      {/* Testimonial */}
      <section className="py-20 px-6 bg-surface">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-xl font-medium text-text-primary leading-relaxed mb-8">
            &ldquo;I used to spend my evenings copy-pasting resumes. Now I open
            my dashboard to see interviews waiting. It feels like cheating. Had
            3 offers on the table simultaneously.&rdquo;
          </p>
          <div className="flex items-center justify-center gap-3">
            <Image
              src="/images/user-icon.png"
              alt="Alex Chen"
              width={40}
              height={40}
              className="rounded-full"
            />
            <div className="text-left">
              <p className="text-sm font-medium text-text-primary">Alex Chen</p>
              <p className="text-xs text-text-muted">Senior Developer</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-cta-gradient py-24 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white leading-tight mb-4">
            Your next job search can feel a lot less overwhelming
          </h2>
          <p className="text-sm text-white/80 leading-relaxed mb-10">
            Set up your profile, upload your resume, and start finding better
            jobs with less effort today.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              href="/login"
              className="bg-white text-accent px-5 py-2.5 rounded-md text-sm font-medium hover:bg-white/90 transition-colors"
              onClick={() => posthog.capture("cta_clicked", { label: "Get Started", location: "bottom_cta" })}
            >
              Get Started
            </Link>
            <Link
              href="/login"
              className="border border-white/40 text-white px-5 py-2.5 rounded-md text-sm font-medium hover:bg-white/10 transition-colors"
              onClick={() => posthog.capture("cta_clicked", { label: "Find Your First Match", location: "bottom_cta" })}
            >
              Find Your First Match
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
