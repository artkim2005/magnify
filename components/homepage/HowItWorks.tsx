import Image from "next/image";

const features = [
  {
    title: "Find Jobs That Actually Fit",
    description:
      "Our AI scores every job 0–100 against your skills and experience so you spend time on the roles worth applying to.",
  },
  {
    title: "Know the Company Before You Apply",
    description:
      "One click and our agent browses the company's public website, building a complete dossier — their tech stack, culture, and why this role exists.",
  },
  {
    title: "Keep Track of Every Application",
    description:
      "All your jobs, scores, and research live in one dashboard. Never lose track of where you are in the process.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-24">
        {/* Row 1 — text left, image right */}
        <div className="grid grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold text-text-primary leading-snug mb-10">
              Manage Your Job Search With Ease
            </h2>
            <div className="flex flex-col gap-7">
              {features.map((feature) => (
                <div key={feature.title}>
                  <h3 className="text-[15px] font-semibold text-text-primary mb-1.5">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border shadow-lg overflow-hidden">
            <Image
              src="/images/jobs-lists.png"
              alt="Jobs list with match scores"
              width={700}
              height={480}
              className="w-full h-auto"
            />
          </div>
        </div>

        {/* Row 2 — image left, text right */}
        <div className="grid grid-cols-2 gap-16 items-center">
          <div className="rounded-2xl border border-border shadow-lg overflow-hidden">
            <Image
              src="/images/agnet-log.png"
              alt="AI company research agent"
              width={700}
              height={480}
              className="w-full h-auto"
            />
          </div>

          <div>
            <h2 className="text-3xl font-bold text-text-primary leading-snug mb-6">
              Apply With More Confidence, Every Time
            </h2>
            <p className="text-sm text-text-secondary leading-relaxed mb-4">
              Before you apply, JobPilot researches the company for you — their
              product, values, tech stack, and culture. You arrive at every
              conversation fully prepared.
            </p>
            <p className="text-sm text-text-secondary leading-relaxed mb-4">
              Our AI surfaces your strongest talking points and the questions
              that signal you did your homework. No more scrambling the night
              before.
            </p>
            <p className="text-sm text-text-secondary leading-relaxed">
              Know the right things to say, the right questions to ask, and
              exactly how your background fits the role — all before you send
              your first application.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
