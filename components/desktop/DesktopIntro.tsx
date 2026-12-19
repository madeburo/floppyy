import { GUIDE_PATH } from "@/lib/site";

export function DesktopIntro() {
  return (
    <div className="space-y-[10px] leading-[1.5]">
      <h1 className="text-[18px] font-bold">Floppyy: Windows 98 Online</h1>
      <p>
        Floppyy is a free Windows 98 desktop simulator that runs in your browser.
        Play Minesweeper or Solitaire, draw in Paint and save notes in My Documents.
        No installation or account needed.
      </p>
      <p>
        It recreates the desktop and built-in apps. It does not boot Microsoft Windows
        or run your own Windows programs.
      </p>
      <a className="cursor-hand inline-block underline" href={GUIDE_PATH} target="_blank" rel="noopener">
        Windows 98 online: simulator or emulator?
      </a>
    </div>
  );
}
