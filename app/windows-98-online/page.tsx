import Link from "next/link";
import { GUIDE_PATH, SITE_URL } from "@/lib/site";
import { JsonLd, pageMetadata, website } from "../metadata";

const title = "Windows 98 Online Emulator or Simulator?";
const description =
  "What runs in Floppyy, how it differs from a Windows 98 emulator, which games work on mobile, and where Paint and Notepad save your files.";

export const metadata = pageMetadata(GUIDE_PATH, title, description);

export default function Windows98Guide() {
  return (
    <main className="floppyy-wallpaper flex h-dvh overflow-auto p-[6px] sm:p-[28px]">
      <JsonLd data={{
        "@type": "WebPage",
        "@id": `${SITE_URL}${GUIDE_PATH}`,
        url: `${SITE_URL}${GUIDE_PATH}`,
        name: title,
        description,
        inLanguage: "en",
        isPartOf: website,
        about: { "@type": "WebApplication", "@id": `${SITE_URL}/#desktop`, name: "Floppyy", url: website.url },
      }} />
      <article className="win-bevel relative m-auto w-full max-w-[760px] text-[15px]">
        <header className="title-gradient flex items-center gap-[6px] px-[6px] py-[4px] text-[14px] font-bold text-white">
          <img src="/icons/help.png" alt="" width="18" height="18" />
          Floppyy Help
        </header>
        <nav aria-label="Quick launch" className="grid grid-cols-2 gap-[4px] p-[6px] sm:grid-cols-4">
          {[
            ["/", "computer", "Open desktop"],
            ["/#minesweeper", "mine", "Minesweeper"],
            ["/#solitaire", "cards", "Solitaire"],
            ["/#paint", "painticon", "Paint"],
          ].map(([href, icon, label]) => (
            <Link key={href} href={href} prefetch={false}
              className="win-button cursor-hand flex h-[44px] items-center justify-center gap-[6px] text-[14px]! hover:underline">
              <img src={`/icons/${icon}.png`} alt="" width="24" height="24" />
              {label}
            </Link>
          ))}
        </nav>
        <div className="win-bevel-inset mx-[5px] mb-[5px] space-y-[18px] p-[18px] font-[Arial,sans-serif] leading-[1.55] [-webkit-font-smoothing:auto] sm:p-[30px] [&_h2]:mb-[4px] [&_h2]:text-[17px] [&_h2]:font-bold [&_h2]:text-[#000080]">
          <div className="flex items-center gap-[12px] border-b border-[#b5b5b5] pb-[14px]">
            <img src="/icons/computer.png" alt="" width="48" height="48" />
            <h1 className="text-[24px] leading-tight font-bold sm:text-[28px]">Windows 98 online</h1>
          </div>
          <p>
            Floppyy is a free Windows 98 desktop simulator for modern browsers.
            It starts with a BIOS screen and opens onto a desktop with a Start menu,
            a taskbar and the familiar cloud wallpaper. You need JavaScript, but no
            account, installation or Windows disk.
          </p>
          <section>
            <h2>Is Floppyy a Windows 98 emulator?</h2>
            <p>
              No. Floppyy recreates the interface with web apps. It cannot boot a Windows
              disk image, install drivers or run your own .exe files. For original Windows
              software, you need a compatible PC emulator or virtual machine and a copy of Windows 98.
            </p>
          </section>
          <section>
            <h2>Which games work on a phone?</h2>
            <p>
              Minesweeper and Solitaire work on touchscreens. The Games folder also has
              Snake, Tetris and Breakout. The bundled DOS games, including DOOM and Dune II,
              run separately in DOSBox through js-dos and require a desktop or laptop with a
              keyboard and mouse.
            </p>
          </section>
          <section>
            <h2>Where do Paint and Notepad save my files?</h2>
            <p>
              My Documents stores drawings and notes in this browser on this device.
              Clearing site data can erase them. To keep a copy, save your work, open
              My Documents and choose <strong>File &gt; Export Backup</strong>.
            </p>
          </section>
          <section>
            <h2>Can I browse the old web?</h2>
            <p>
              Dial-Up Networking simulates a modem connection. Open Internet Explorer
              or Netscape Navigator, then try a favorite like Yahoo or AltaVista.
              Archived pages come from the Internet Archive&apos;s Wayback Machine, so some
              links and images may be missing.
            </p>
          </section>
          <Link href="/" prefetch={false} className="cursor-hand inline-flex items-center gap-[8px] font-bold text-[#0000bb] underline">
            <img src="/icons/desktop.png" alt="" width="20" height="20" />
            Open the Floppyy desktop
          </Link>
        </div>
      </article>
    </main>
  );
}
