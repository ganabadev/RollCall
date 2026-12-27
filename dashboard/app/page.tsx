import Image from "next/image";
import { Check, ShieldKeyhole } from "lucide-react";

import { ThemeToggleCompact } from "@/components/toggle-theme";
import logo from "@/public/images/logo2.png";

const dummyData = [
  { id: 1, label: "Less admin, more impact" },
  { id: 2, label: "A clearer picture of your campus" },
  { id: 3, label: "A workspace that’s yours" },
];

export default function Home() {
  return (
    <main className="grid min-h-screen grid-cols-1 text-white md:grid-cols-2">
      <section className="relative isolate flex flex-col gap-14 overflow-hidden bg-linear-to-br from-primary-dark via-primary to-[#163d20] p-8 md:p-12">
        <div className="absolute inset-0 -z-10 bg-black/10" />

        <div className="flex items-center gap-2">
          <div className="p-1 rounded-md bg-primary/70">
            <Image
              src={logo}
              alt="RollCall logo"
              width={28}
              height={28}
              priority
              className="object-contain"
            />
          </div>
          <h1 className="text-xl font-semibold">RollCall.</h1>
        </div>

        <div className="space-y-8 font-medium">
          <p>EVERY PRESENCE MATTERS</p>

          <h1 className="text-5xl font-black">
            More connection. <br />
            Less roll call.
          </h1>

          <p className="text-white/80">
            A simpler way to manage attendance. <br />A little more time for
            what really matters.
          </p>
        </div>

        <div className="w-full max-w-100 rotate-[-4deg] rounded-3xl border border-border bg-card p-8 shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-1 rounded-md bg-primary/10">
                <Image
                  src="https://res.cloudinary.com/ganaba/image/upload/v1798387647/qrcode_zbnccq.png"
                  alt="RollCall logo"
                  width={38}
                  height={38}
                  priority
                  className="object-contain"
                />
              </div>

              <div>
                <p className="font-semibold text-gray-900">
                  One scan. You’re here.
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Attendance, made effortless.
                </p>
              </div>
            </div>

            <span className="w-2 h-2 rounded-full bg-primary" />
          </div>

          <div className="flex items-center justify-center py-4">
            <Image
              src="https://res.cloudinary.com/ganaba/image/upload/v1798387647/qrcode_zbnccq.png"
              alt="Attendance QR code"
              width={100}
              height={100}
              priority
              className="object-contain"
            />
          </div>

          <div className="relative flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {["ET", "NW", "OJ"].map((initials) => (
                  <div
                    key={initials}
                    className="flex items-center justify-center text-xs font-semibold text-gray-700 bg-gray-100 border-2 border-white rounded-full h-9 w-9"
                  >
                    {initials}
                  </div>
                ))}
              </div>

              <p className="text-xs text-gray-500">+42 students checked in</p>
            </div>

            <div className="absolute top-0 flex items-center gap-2 px-4 py-3 text-white w-60 left-40 rounded-xl bg-primary rotate-4">
              <span className="flex items-center justify-center rounded-full w-7 h-7 bg-white/20">
                <ShieldKeyhole size={15} />
              </span>
              <span className="text-xs font-semibold">
                Every check-in counts
              </span>
            </div>
          </div>

          <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-gray-200">
            <div className="h-full w-[72%] rounded-full bg-primary" />
          </div>
        </div>

        <div className="z-10 space-y-3 text-white/80">
          {dummyData.map((data) => (
            <div key={data.id} className="flex items-center gap-4">
              <Check size={15} />
              <p>{data.label}</p>
            </div>
          ))}
        </div>

        <p className="z-10 mt-auto text-sm text-white/70">
          Built for institutions. Made for people.
        </p>

        <div className="absolute rounded-full bottom-10 bg-primary/20 w-50 h-50" />
        <div className="absolute rounded-full top-6 right-6 bg-primary/20 w-50 h-50" />
      </section>

      <section className="relative flex items-center justify-center p-8 min-h-125 bg-background">
        <div className="absolute right-6 top-6">
          <ThemeToggleCompact />
        </div>

        <h1 className="text-3xl font-bold text-foreground">
          Attendance dashboard
        </h1>
      </section>
    </main>
  );
}
