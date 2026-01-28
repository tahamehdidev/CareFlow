import Link from "next/link";

import { PatientForm } from "@/components/forms/PatientForm";
import { PasskeyModal } from "@/components/PasskeyModal";

const Home = ({ searchParams }: SearchParamProps) => {
  const isAdmin = searchParams?.admin === "true";

  return (
    <div className="relative h-screen w-full overflow-hidden bg-[#0B0D10]">
      {isAdmin && <PasskeyModal />}

      {/* Background accents */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {/* subtle grid */}
        <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(to_right,#FFFFFF_1px,transparent_1px),linear-gradient(to_bottom,#FFFFFF_1px,transparent_1px)] [background-size:72px_72px]" />

        {/* green glow blobs */}
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute -right-24 top-24 h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute bottom-[-8rem] left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl" />
      </div>

      <main className="relative mx-auto flex h-full w-full max-w-6xl items-center justify-center px-4">
        {/* Make both sides stretch to the same height */}
        <div className="grid w-full items-stretch gap-6 lg:grid-cols-[1fr_520px]">
          {/* Left: Platform intro */}
          <section className="hidden lg:block">
            <div className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-8 shadow-[0_20px_60px_rgba(0,0,0,0.55)] backdrop-blur">
              <div className="flex items-center justify-between gap-3">
                {/* Text logo */}
                <div className="leading-none">
                  <p
                    className="text-[20px] font-semibold tracking-tight text-white"
                    style={{
                      fontFamily:
                        '"Fraunces", ui-serif, Georgia, Cambria, "Times New Roman", Times, serif',
                      letterSpacing: "-0.02em",
                    }}
                  >
                    Care<span className="text-emerald-400">Flow</span>
                  </p>
                </div>

                <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-[12px] font-semibold text-emerald-400">
                  Secure Check-In
                </span>
              </div>

              <h1 className="mt-10 text-[34px] font-bold leading-[38px] tracking-tight text-white">
                A faster, safer way to
                <span className="text-emerald-400"> start your visit.</span>
              </h1>

              <p className="mt-4 text-[14px] leading-[20px] text-white/60">
                Complete your intake before you arrive—update contact details,
                insurance, and visit information in one place.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-3">
                {[
                  {
                    title: "HIPAA-ready workflows",
                    desc: "Privacy-first data handling",
                  },
                  {
                    title: "Accurate intake",
                    desc: "Fewer errors at reception",
                  },
                  {
                    title: "Shorter waiting time",
                    desc: "Check in in minutes",
                  },
                  {
                    title: "Care-team visibility",
                    desc: "Details available pre-visit",
                  },
                ].map((f) => (
                  <div
                    key={f.title}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                  >
                    <p className="text-[14px] font-medium text-white">
                      {f.title}
                    </p>
                    <p className="mt-1 text-[12px] text-white/55">{f.desc}</p>
                  </div>
                ))}
              </div>

              {/* Push trust bar to the bottom so the card height matches nicely */}
              <div className="mt-auto pt-8">
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-5 w-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden
                      >
                        <path d="M12 1l3 5 5 1-3.5 4 1 6-5.5-2.5L6.5 17l1-6L4 7l5-1 3-5z" />
                      </svg>
                    </div>

                    <div className="leading-tight">
                      <p className="text-[14px] font-medium text-white">
                        Trusted, clinic-grade experience
                      </p>
                      <p className="text-[12px] text-white/55">
                        Encrypted transfer • Role-based access
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-[12px] text-white/55">
                    <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                    Systems online
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Right: Form card */}
          <section className="mx-auto w-full max-w-[520px]">
            <div className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.65)] backdrop-blur sm:p-8">
              {/* Mobile header */}
              <div className="mb-6 flex items-center justify-between lg:hidden">
                <div className="leading-none">
                  <p
                    className="text-[20px] font-semibold tracking-tight text-white"
                    style={{
                      fontFamily:
                        '"Fraunces", ui-serif, Georgia, Cambria, "Times New Roman", Times, serif',
                      letterSpacing: "-0.02em",
                    }}
                  >
                    Care<span className="text-emerald-400">Flow</span>
                  </p>
                </div>

                <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-[12px] font-semibold text-emerald-400">
                  Check-In
                </span>
              </div>

              <div className="mb-6">
                <h2 className="text-[22px] font-bold leading-[26px] text-white">
                  Patient registration
                </h2>
                <p className="mt-2 text-[14px] text-white/60">
                  Provide your details to help your care team prepare for your
                  visit.
                </p>
              </div>

              {/* Form */}
              <PatientForm />

              {/* Footer pinned to bottom */}
              <div className="mt-auto pt-6">
                <div className="flex items-center justify-between border-t border-white/10 pt-4">
                  <p className="text-[12px] text-white/50">© 2026 CareFlow</p>

                  <Link
                    href="/?admin=true"
                    className="text-[14px] font-medium text-emerald-400 hover:opacity-80"
                  >
                    Admin
                  </Link>
                </div>

                <p className="mt-3 text-center text-[12px] text-white/50">
                  Need help? Contact the front desk.
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Home;
