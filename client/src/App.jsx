import React from 'react';
import Navbar from './components/Navbar';
import FaceDetector from './components/FaceDetector';

function App() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_0_0,#fde68a_0,#fefce8_40%,#f97316_100%)] text-slate-950">
      <Navbar />

      <main className="pt-28 pb-16 px-4 flex flex-col items-center">
        <section className="w-full max-w-6xl mx-auto grid gap-10 md:grid-cols-[1.2fr_minmax(0,1fr)] items-center">
          <div className="space-y-5">
            <p className="inline-flex items-center gap-2 rounded-full border-2 border-slate-900 bg-yellow-300 px-4 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] shadow-[3px_3px_0_#0f172a]">
              VKS Studios
              <span className="h-1 w-1 rounded-full bg-slate-900" />
              Face Scan
            </p>

            <h1 className="text-4xl md:text-6xl font-black leading-tight tracking-tight">
              <span className="block gradient-text">Live Face Scan</span>
              <span className="block text-base md:text-lg mt-2 font-semibold tracking-[0.22em] uppercase">
                Camera · Emotions · In browser
              </span>
            </h1>

            <p className="max-w-md text-sm md:text-base font-medium text-slate-800">
              Turn on your camera or upload a photo and let Face Scan highlight faces and moods in real time.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button className="inline-flex items-center gap-2 rounded-[0.9rem] border-2 border-slate-900 bg-emerald-400 px-5 py-2.5 text-xs md:text-sm font-semibold uppercase tracking-[0.18em] shadow-[4px_4px_0_#0f172a]">
                Start Face Scan
              </button>
              <p className="text-[0.65rem] md:text-xs font-semibold uppercase tracking-[0.2em] text-slate-700">
                No login • Runs locally
              </p>
            </div>

            <div className="grid gap-3 md:grid-cols-3 max-w-md">
              <MetaChip label="On‑device" value="Privacy first" />
              <MetaChip label="Emotions" value="7 classes" />
              <MetaChip label="API" value="Quotable quotes" />
            </div>
          </div>

          <div className="glass-panel relative p-4 md:p-6 bg-amber-100">
            <FaceDetector />
          </div>
        </section>

        <footer className="mt-16 text-[0.65rem] md:text-xs font-semibold uppercase tracking-[0.18em] text-slate-600 flex flex-col md:flex-row items-center gap-3">
          <span>© 2025 Face Scan • VKS Studios</span>
          <span className="hidden md:inline-block h-[2px] w-6 bg-slate-900" />
          <span>UI inspired by neobrutalism.dev</span>
        </footer>
      </main>
    </div>
  );
}

const MetaChip = ({ label, value }) => (
  <div className="rounded-[0.9rem] border-2 border-slate-900 px-3 py-2 shadow-[3px_3px_0_#0f172a] bg-amber-200 flex flex-col gap-0.5">
    <span className="text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-slate-700">{label}</span>
    <span className="text-xs font-semibold text-slate-900">{value}</span>
  </div>
);

export default App;
