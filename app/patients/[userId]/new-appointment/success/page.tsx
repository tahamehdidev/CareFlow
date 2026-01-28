import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Doctors } from "@/constants";
import { getAppointment } from "@/lib/actions/appointment.actions";
import { formatDateTime } from "@/lib/utils";

const RequestSuccess = async ({
  searchParams,
  params: { userId },
}: SearchParamProps) => {
  const appointmentId = (searchParams?.appointmentId as string) || "";
  const appointment = await getAppointment(appointmentId);

  const doctor = Doctors.find(
    (doctor) => doctor.name === appointment.primaryPhysician
  );

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0B0D10]">
      {/* Background accents */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(to_right,#FFFFFF_1px,transparent_1px),linear-gradient(to_bottom,#FFFFFF_1px,transparent_1px)] [background-size:72px_72px]" />
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute -right-24 top-24 h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute bottom-[-8rem] left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl" />
      </div>

      <main className="relative mx-auto flex min-h-screen max-w-6xl items-center justify-center px-4 py-8">
        <section className="w-full">
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur shadow-[0_20px_60px_rgba(0,0,0,0.65)] sm:p-10">
            {/* Header */}
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <Link href="/" className="leading-tight">
                <p className="text-[14px] font-semibold text-white">CareFlow</p>
                <p className="text-[12px] text-white/50">
                  Appointment Portal
                </p>
              </Link>

              <div className="flex items-center gap-3">
                <span className="inline-flex rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-[12px] font-semibold text-emerald-400">
                  Request received
                </span>
                <Link
                  href="/"
                  className="text-[14px] font-medium text-emerald-400 hover:opacity-80"
                >
                  Back to home
                </Link>
              </div>
            </div>

            {/* Cards */}
            <div className="grid gap-6 lg:grid-cols-2 items-stretch">
              {/* LEFT CARD */}
              <section className="h-full flex flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                <div className="flex flex-1 flex-col items-center text-center">
                  <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-500/25 bg-emerald-500/10">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-7 w-7 text-emerald-300"
                    >
                      <path
                        d="M20 7L10.5 16.5L4 10"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>

                  <h1 className="text-[22px] font-bold text-white">
                    Appointment request submitted
                  </h1>

                  <p className="mt-2 max-w-[52ch] text-[14px] text-white/60">
                    We’ll review availability and contact you shortly to confirm
                    your visit details.
                  </p>

                  <div className="mt-6 flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
                    <Button
                      variant="outline"
                      className="h-11 rounded-xl border-white/10 bg-white/[0.03] text-white hover:bg-white/[0.06]"
                      asChild
                    >
                      <Link href={`/patients/${userId}/new-appointment`}>
                        New Appointment
                      </Link>
                    </Button>

                    <Button
                      className="h-11 rounded-xl bg-emerald-500 text-emerald-950 hover:bg-emerald-400"
                      asChild
                    >
                      <Link href="/">Return to Dashboard</Link>
                    </Button>
                  </div>

                  <div className="mt-6 w-full rounded-xl border border-white/10 bg-white/[0.02] p-4 text-left">
                    <p className="text-[12px] font-semibold text-white/70">
                      What happens next?
                    </p>
                    <ul className="mt-2 space-y-2 text-[13px] text-white/60">
                      <li>• Clinic reviews your request</li>
                      <li>• You receive confirmation details</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* RIGHT CARD */}
              <section className="h-full flex flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                <div className="flex-1">
                  <h2 className="text-[16px] font-semibold text-white">
                    Requested appointment details
                  </h2>
                  <p className="mt-1 text-[13px] text-white/60">
                    Review the information sent to the clinic.
                  </p>

                  <div className="mt-5 space-y-4">
                    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 flex items-center gap-3">
                      <Image
                        src={doctor?.image!}
                        alt="doctor"
                        width={40}
                        height={40}
                        className="rounded-full object-cover"
                      />
                      <div>
                        <p className="text-[12px] text-white/50">Physician</p>
                        <p className="text-[14px] font-semibold text-white">
                          Dr. {doctor?.name}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 flex items-center gap-3">
                      <Image
                        src="/assets/icons/calendar.svg"
                        height={20}
                        width={20}
                        alt="calendar"
                      />
                      <div>
                        <p className="text-[12px] text-white/50">
                          Requested time
                        </p>
                        <p className="text-[14px] font-semibold text-white">
                          {formatDateTime(appointment.schedule).dateTime}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4">
                      <p className="text-[12px] font-semibold text-emerald-200">
                        Status
                      </p>
                      <p className="text-[13px] text-emerald-100/80">
                        Pending confirmation
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.02] p-4">
                  <p className="text-[12px] font-semibold text-white/70">
                    Need help?
                  </p>
                  <p className="text-[13px] text-white/60">
                    Contact the front desk if changes are needed.
                  </p>
                </div>
              </section>
            </div>

            {/* Footer */}
            <div className="mt-8 border-t border-white/10 pt-4 flex flex-col sm:flex-row items-center justify-between gap-2">
              <p className="text-[12px] text-white/50">© 2026 CareFlow</p>
              <p className="text-[12px] text-white/50">
                Need help? Contact the front desk.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default RequestSuccess;
