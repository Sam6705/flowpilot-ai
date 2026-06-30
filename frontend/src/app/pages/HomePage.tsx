import { APP_CONFIG } from "@/config/app";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50">
      <section className="text-center">
        <h1 className="text-6xl font-bold tracking-tight">
          {APP_CONFIG.name}
        </h1>

        <p className="mt-5 text-xl text-slate-600">
          {APP_CONFIG.subtitle}
        </p>
      </section>
    </main>
  );
}