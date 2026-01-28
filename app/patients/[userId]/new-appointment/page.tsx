import Image from "next/image";
import Link from "next/link";

import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { getPatient } from "@/lib/actions/patient.actions";

const Appointment = async ({ params: { userId } }: SearchParamProps) => {
  const patient = await getPatient(userId);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0B0D10]">
      {/* Background accents */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {/* subtle grid */}
        <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(to_right,#FFFFFF_1px,transparent_1px),linear-gradient(to_bottom,#FFFFFF_1px,transparent_1px)] [background-size:72px_72px]" />

        {/* green glow blobs */}
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute -right-24 top-24 h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute bottom-[-8rem] left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl" />
      </div>

      <main className="relative mx-auto flex min-h-screen w-full max-w-6xl items-center justify-center px-4 py-10">
        <section className="w-full">
          <div className="mx-auto w-full rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.65)] backdrop-blur sm:p-10">
            {/* Header */}
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="hidden sm:inline-flex rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-[12px] font-semibold text-emerald-400">
                  New appointment
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 sm:justify-end">
                <span className="inline-flex sm:hidden rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-[12px] font-semibold text-emerald-400">
                  New appointment
                </span>

                <Link
                  href="/"
                  className="text-[14px] font-medium text-emerald-400 hover:opacity-80"
                >
                  Back to home
                </Link>
              </div>
            </div>

            {/* Intro */}
            <div className="mb-8">
              <h1 className="text-[22px] font-bold leading-[26px] text-white">
                Schedule your visit
              </h1>
              <p className="mt-2 text-[14px] text-white/60">
                Choose a physician and a time that works for you. We’ll share
                the details with the clinic.
              </p>
            </div>

            {/* Form (functionality unchanged) */}
            <AppointmentForm
              patientId={patient?.$id}
              userId={userId}
              type="create"
            />

            {/* Footer */}
            <div className="mt-10 border-t border-white/10 pt-5">
              <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
                <p className="text-[12px] text-white/50">© 2026 CareFlow</p>
                <p className="text-[12px] text-white/50">
                  Need help? Contact the front desk.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Appointment;
