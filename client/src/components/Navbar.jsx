import React from 'react';
import { ScanFace } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="fixed inset-x-0 top-0 z-40 px-4 pt-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-[1.1rem] border-2 border-slate-900 bg-yellow-300 px-4 py-3 shadow-[4px_4px_0_#0f172a]">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-slate-900 bg-slate-900 text-yellow-200 shadow-[3px_3px_0_#0f172a]">
            <ScanFace className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <p className="text-xs font-semibold uppercase tracking-[0.2em]">VKS Studios</p>
            <p className="text-sm md:text-base font-black tracking-tight">
              Face <span className="underline decoration-4 decoration-slate-900 underline-offset-[6px]">Scan</span>
            </p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.2em]">
          <a href="#demo" className="rounded-full border-2 border-slate-900 bg-amber-100 px-3 py-1 hover:-translate-y-[1px] hover:shadow-[2px_2px_0_#0f172a] transition">
            Face Scan demo
          </a>
          <a href="#about" className="px-2 py-1 hover:text-slate-900/70">
            About VKS Studios
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
