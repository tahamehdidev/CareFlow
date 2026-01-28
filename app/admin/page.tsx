import Image from "next/image";
import Link from "next/link";

import { StatCard } from "@/components/StatCard";
import { columns } from "@/components/table/columns";
import { DataTable } from "@/components/table/DataTable";
import { getRecentAppointmentList } from "@/lib/actions/appointment.actions";

const AdminPage = async () => {
  const appointments = await getRecentAppointmentList();

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0B0D10]">
      {/* Background accents (same vibe as Register) */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {/* subtle grid */}
        <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(to_right,#FFFFFF_1px,transparent_1px),linear-gradient(to_bottom,#FFFFFF_1px,transparent_1px)] [background-size:72px_72px]" />

        {/* emerald glow blobs */}
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute -right-24 top-24 h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute bottom-[-8rem] left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
        {/* Top bar */}
        <header className="mb-10">
          <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.65)] backdrop-blur sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex items-center gap-4">
              <Link href="/" className="group inline-flex items-center gap-3">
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
                  <p className="mt-1 text-[12px] text-white/55">
                    Admin workspace
                  </p>
                </div>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-[12px] font-semibold text-emerald-400">
                Admin Dashboard
              </span>
              <p className="text-[13px] font-medium text-white/60">
                Manage today’s appointments
              </p>
            </div>
          </div>
        </header>

        {/* Main card */}
        <main className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.65)] backdrop-blur sm:p-10">
          {/* Hero */}
          <section className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <h1
                className="text-[34px] font-semibold leading-tight tracking-tight text-white sm:text-[40px]"
                style={{ letterSpacing: "-0.03em" }}
              >
                Welcome back <span className="text-emerald-400">👋</span>
              </h1>
              <p className="max-w-xl text-[14px] text-white/60">
                Start the day by reviewing new requests, confirming schedules,
                and keeping the clinic running smoothly.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
                <p className="text-[12px] font-semibold text-white/70">
                  Quick tip
                </p>
                <p className="mt-1 text-[12px] text-white/55">
                  Pending items usually need triage first.
                </p>
              </div>
            </div>
          </section>

          {/* Stats */}
          <section className="mb-10">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-4 shadow-[0_14px_40px_rgba(0,0,0,0.35)] sm:p-5">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-[12px] font-semibold text-white/70">
                    Overview
                  </p>
                  <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-white/60">
                    Live
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  <StatCard
                    type="appointments"
                    count={appointments.scheduledCount}
                    label="Scheduled appointments"
                    icon={"/assets/icons/appointments.svg"}
                  />
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-4 shadow-[0_14px_40px_rgba(0,0,0,0.35)] sm:p-5">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-[12px] font-semibold text-white/70">
                    Needs review
                  </p>
                  <span className="inline-flex items-center rounded-full border border-amber-500/25 bg-amber-500/10 px-2.5 py-1 text-[11px] font-medium text-amber-300/90">
                    Pending
                  </span>
                </div>
                <StatCard
                  type="pending"
                  count={appointments.pendingCount}
                  label="Pending appointments"
                  icon={"/assets/icons/pending.svg"}
                />
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-4 shadow-[0_14px_40px_rgba(0,0,0,0.35)] sm:p-5">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-[12px] font-semibold text-white/70">
                    Changes
                  </p>
                  <span className="inline-flex items-center rounded-full border border-rose-500/25 bg-rose-500/10 px-2.5 py-1 text-[11px] font-medium text-rose-300/90">
                    Cancelled
                  </span>
                </div>
                <StatCard
                  type="cancelled"
                  count={appointments.cancelledCount}
                  label="Cancelled appointments"
                  icon={"/assets/icons/cancelled.svg"}
                />
              </div>
            </div>
          </section>

          {/* Table */}
          <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
            <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[16px] font-semibold text-white">
                  Recent appointments
                </p>
                <p className="mt-1 text-[12px] text-white/55">
                  Review requests, update status, and keep everything on track.
                </p>
              </div>

              <div className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <p className="text-[12px] font-medium text-white/60">
                  Data synced
                </p>
              </div>
            </div>

            <DataTable columns={columns} data={appointments.documents} />
          </section>

          {/* Footer */}
          <div className="mt-10 border-t border-white/10 pt-5">
            <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
              <p className="text-[12px] text-white/50">© 2026 CareFlow</p>
              <p className="text-[12px] text-white/50">
                Tip: Keep pending queue clean for faster intake.
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminPage;
