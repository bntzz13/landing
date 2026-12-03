/** Device frame (screen bezel + base) around a marketing preview. Decorative. */
export function LaptopFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      <div className="relative rounded-t-[18px] border border-white/[0.12] bg-[#05081a] p-2 shadow-[0_50px_120px_-40px_rgba(0,0,0,0.9)] sm:p-3">
        <span className="absolute left-1/2 top-[5px] hidden h-1 w-1 -translate-x-1/2 rounded-full bg-white/15 sm:block" aria-hidden />
        {children}
      </div>
      <div aria-hidden className="relative -mx-[6%] h-3.5 rounded-b-[14px] bg-gradient-to-b from-[#2a3050] to-[#151a33] sm:h-4">
        <span className="absolute left-1/2 top-0 h-1.5 w-[16%] -translate-x-1/2 rounded-b-md bg-[#0b0f24]" />
      </div>
      <div aria-hidden className="mx-auto h-6 w-[70%] rounded-full bg-black/50 blur-xl" />
    </div>
  );
}
