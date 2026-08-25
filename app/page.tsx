import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-zinc-950">
      <main className="flex w-full max-w-3xl flex-col items-center justify-between gap-12 rounded-2xl bg-white p-8 shadow-sm dark:bg-zinc-900 sm:p-16">
        
        {/* Profile Image & Header Section */}
        <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
          <div className="relative h-32 w-32 overflow-hidden rounded-full border-2 border-zinc-200 dark:border-zinc-700">
            <Image
              src="/pp.jpeg"
              alt="Ali Habib"
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
              Ali Habib
            </h1>
            <p className="text-lg font-medium text-blue-600 dark:text-blue-400">
              Software Developer & Web Creator
            </p>
          </div>
        </div>

        {/* Bio Section */}
        <div className="max-w-xl text-center sm:text-left">
          <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            Welcome to my personal space! I build modern, high-performance web applications.
            Passionate about crafting clean UI experiences, solving complex technical problems, 
            and building digital tools.
          </p>
        </div>

        {/* Action Buttons / Social Links */}
        <div className="flex flex-col w-full gap-4 text-base font-medium sm:flex-row sm:w-auto">
          <a
            className="flex h-12 items-center justify-center rounded-full bg-zinc-900 px-8 text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
            href="mailto:your-email@example.com"
          >
            Get in Touch
          </a>
          <a
            className="flex h-12 items-center justify-center rounded-full border border-zinc-300 px-8 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800 dark:text-zinc-50"
            href="https://github.com/Ali51215"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub Profile
          </a>
        </div>

      </main>
    </div>
  );
}