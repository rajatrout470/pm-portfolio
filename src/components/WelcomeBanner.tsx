import { SparkleStarIcon } from "./icons";

const SKY_BACKGROUND = {
  backgroundImage: [
    "radial-gradient(ellipse 220px 70px at 8% 15%, rgba(255,255,255,0.85), transparent 70%)",
    "radial-gradient(ellipse 280px 90px at 28% 8%, rgba(255,255,255,0.7), transparent 70%)",
    "radial-gradient(ellipse 200px 60px at 55% 20%, rgba(255,255,255,0.55), transparent 70%)",
    "radial-gradient(ellipse 260px 80px at 85% 12%, rgba(255,255,255,0.75), transparent 70%)",
    "radial-gradient(ellipse 320px 100px at 5% 55%, rgba(255,255,255,0.8), transparent 70%)",
    "radial-gradient(ellipse 240px 70px at 92% 45%, rgba(255,255,255,0.65), transparent 70%)",
    "radial-gradient(ellipse 300px 90px at 15% 92%, rgba(255,255,255,0.75), transparent 70%)",
    "radial-gradient(ellipse 260px 80px at 45% 95%, rgba(255,255,255,0.6), transparent 70%)",
    "radial-gradient(ellipse 280px 90px at 78% 88%, rgba(255,255,255,0.7), transparent 70%)",
    "radial-gradient(ellipse 180px 55px at 65% 60%, rgba(255,255,255,0.4), transparent 70%)",
    "linear-gradient(to bottom, #0ea5e9, #7dd3fc, #e0f2fe)",
  ].join(", "),
};

export default function WelcomeBanner() {
  return (
    <div
      className="relative overflow-hidden px-5 py-16 sm:px-10 sm:py-24"
      style={SKY_BACKGROUND}
    >
      <div className="relative mx-auto max-w-xl">
        <div className="relative rounded-[1.5rem] border-[3px] border-dashed border-zinc-300 bg-white px-8 py-10 shadow-xl sm:px-12 sm:py-14">
          <SparkleStarIcon className="absolute -right-4 -top-4 h-9 w-9 text-zinc-300 drop-shadow-sm sm:-right-6 sm:-top-6 sm:h-12 sm:w-12" />
          <SparkleStarIcon className="absolute -bottom-4 -left-4 h-7 w-7 text-zinc-300 drop-shadow-sm sm:-bottom-6 sm:-left-6 sm:h-9 sm:w-9" />

          <p className="flex flex-wrap items-baseline gap-x-2 text-lg font-medium text-zinc-500 sm:text-xl">
            Hey! Welcome to my
          </p>
          <h2 className="font-serif text-6xl font-bold italic leading-none tracking-tight text-zinc-900 sm:text-7xl">
            portfolio
          </h2>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-2">
            <span className="text-sm font-semibold text-zinc-400">2026</span>
            <span className="text-right leading-tight text-zinc-700">
              <span className="block text-lg font-semibold sm:text-xl">
                Rajat Kumar Rout
              </span>
              <span className="block text-sm font-medium text-zinc-500">
                Project Manager &amp; Operations
              </span>
              <span className="block text-xs text-zinc-400">
                Software Engineering Background
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
