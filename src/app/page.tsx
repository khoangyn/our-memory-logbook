export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-stone-50 px-6 py-16 text-stone-900 dark:bg-stone-950 dark:text-stone-100">
      <main className="w-full max-w-2xl rounded-2xl border border-stone-200 bg-white p-10 shadow-sm sm:p-14 dark:border-stone-800 dark:bg-stone-900">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">
          Digital Memory Book
        </p>
        <h1 className="mt-4 font-sans text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl dark:text-stone-50">
          Our Memory Logbook
        </h1>
        <p className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-300">
          A quiet, thoughtful space for preserving shared memories, milestones,
          and everyday stories—crafted to feel like a timeless keepsake.
        </p>
        <div className="mt-8 border-t border-stone-200 pt-6 text-sm text-stone-500 dark:border-stone-800 dark:text-stone-400">
          Foundation setup complete. Ready for upcoming chapters.
        </div>
      </main>
    </div>
  );
}
