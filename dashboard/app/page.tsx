import Image from "next/image";

import { ThemeToggleCompact } from "@/components/toggle-theme";
import logo from "@/public/images/logo2.png";

export default function Home() {
  return (
    <main className="grid min-h-screen grid-cols-2 text-white">
      <section className="p-8 space-y-24 bg-primary">
        <Image
          src={logo}
          alt="RollCall logo"
          width={50}
          height={50}
          priority
          className="object-contain"
        />

        <div className="space-y-8">
          <p>EVERY PRESENCE MATTERS</p>

          <h1 className="text-5xl font-bold">
            More connection. <br /> Less roll call.
          </h1>

          <p className="text-border">
            A simpler way to manage attendance. A little more time for what
            really matters.
          </p>
        </div>

        <div className="bg-card"></div>
      </section>

      <section className="relative flex items-center justify-center">
        <div className="absolute right-6 top-6">
          <ThemeToggleCompact />
        </div>

        <h1 className="text-3xl font-bold">Attendance dashboard</h1>
      </section>
    </main>
  );
}
