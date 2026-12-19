"use client";

import dynamic from "next/dynamic";
import { useState, type ReactNode } from "react";

const Desktop = dynamic(() => import("./Desktop"), { ssr: false });

export function DesktopLauncher({ children }: { children: ReactNode }) {
  const [started, setStarted] = useState(false);

  // Keep the server-rendered introduction available as Help once the BIOS starts.
  return (
    <>
      <div
        id="desktop-info"
        role={started ? "dialog" : "main"}
        aria-label="About this desktop"
        popover={started ? "auto" : undefined}
        className={started
          ? "win-bevel fixed inset-auto right-[4px] bottom-[32px] m-0 max-h-[calc(100dvh-40px)] w-[360px] max-w-[calc(100vw-8px)] overflow-auto border-0 text-[14px] text-black"
          : "h-dvh overflow-auto bg-black p-4 font-mono text-[14px] text-[#ccc]"}
      >
        {started && (
          <div className="title-gradient flex items-center gap-[5px] px-[4px] py-[3px] text-[12px] font-bold text-white">
            <img src="/icons/help.png" alt="" width="16" height="16" />
            Floppyy Help
          </div>
        )}
        <div className={started ? "win-bevel-inset m-[4px] p-[14px] [&_a]:text-[#0000bb]" : "max-w-[540px]"}>
          {children}
          <noscript><p className="mt-4 text-white">Enable JavaScript to start the desktop.</p></noscript>
        </div>
        {started && (
          <div className="flex justify-end p-[4px]">
            <button type="button" className="win-button min-w-[80px]" popoverTarget="desktop-info" popoverTargetAction="hide">
              Close
            </button>
          </div>
        )}
      </div>
      <Desktop onStart={setStarted} />
    </>
  );
}
