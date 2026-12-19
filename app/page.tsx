import { DesktopLauncher } from "@/components/desktop/DesktopLauncher";
import { DesktopIntro } from "@/components/desktop/DesktopIntro";
import { DESKTOP_DESCRIPTION, GUIDE_PATH, SITE_URL } from "@/lib/site";
import { JsonLd, pageMetadata, website } from "./metadata";

export const metadata = pageMetadata("/", "Windows 98 Online: Free Desktop Simulator", DESKTOP_DESCRIPTION);

export default function Home() {
  return (
    <>
      <JsonLd data={{
        "@graph": [
          website,
          {
            "@type": "WebApplication",
            "@id": `${SITE_URL}/#desktop`,
            name: "Floppyy",
            url: website.url,
            description: DESKTOP_DESCRIPTION,
            applicationCategory: "EntertainmentApplication",
            operatingSystem: "Any",
            browserRequirements: "Requires JavaScript and a modern web browser.",
            image: `${SITE_URL}/og-image.jpg`,
            isAccessibleForFree: true,
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            isPartOf: { "@id": website["@id"] },
            subjectOf: { "@id": `${SITE_URL}${GUIDE_PATH}` },
          },
        ],
      }} />
      <DesktopLauncher>
        <DesktopIntro />
      </DesktopLauncher>
    </>
  );
}
