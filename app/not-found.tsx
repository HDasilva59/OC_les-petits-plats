import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-black text-white">
      <main className="relative flex flex-1 items-center justify-center overflow-hidden">
        <Image src="/hero.jpg" alt="Les Petits Plats" fill priority className="object-cover" />
        <div className="absolute inset-0 bg-black/65" />

        <header className="absolute top-0 left-0 z-10 w-full px-6 pt-8 md:px-12 md:pt-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[28px] uppercase leading-none text-white md:text-[40px]"
            style={{ fontFamily: "var(--font-anton)" }}
          >
            <span>LES PETITS PLATS</span>
            <span aria-hidden="true" className="mt-[2px] h-[12px] w-[12px] rounded-full border-[2px] border-white" />
          </Link>
        </header>

        <section className="relative z-10 px-6 text-center">
          <h1 className="text-[62px] leading-none text-yellow md:text-[72px]" style={{ fontFamily: "var(--font-anton)" }}>
            404 :(
          </h1>
          <p className="mt-4 text-[34px] leading-[1.1] text-white md:text-[52px]" style={{ fontFamily: "var(--font-anton)" }}>
            La page que vous demandez est introuvable.
          </p>
        </section>
      </main>

      <footer className="bg-black py-10 text-center text-sm text-white">
        Copyright © {new Date().getFullYear()} - Les Petits Plats
      </footer>
    </div>
  );
}
