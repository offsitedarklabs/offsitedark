import { IndexHero } from "@/components/index-hero";
import { ToolsIndex } from "@/components/tools-index";
import { getKaliTools } from "@/lib/kali-tools";
import { buildPageMetadata } from "@/lib/metadata";
import { METASPLOIT_SECTION } from "@/lib/tools-data";
import {
  getExternalToolListItems,
  getPopularToolListItems,
} from "@/lib/tools-registry";

export default function ToolsPage() {
  const kali = getKaliTools();
  const popularTools = getPopularToolListItems();
  const externalTools = getExternalToolListItems();

  return (
    <div>
      <IndexHero eyebrow="Reference Index" title="TOOLS" />

      <div className="cell border-x-0 px-6 py-4 md:px-10">
        <p className="max-w-3xl font-serif text-base italic leading-relaxed text-white/60 md:text-lg">
          Field reference for offensive and defensive tooling. Curated market
          tools, framework internals, external archives, and a practitioner
          shortlist of Kali Linux essentials.
        </p>
      </div>

      <ToolsIndex
        popularTools={popularTools}
        externalTools={externalTools}
        kaliCategories={kali.categories}
        kaliToolCount={kali.toolCount}
        metasploitSection={METASPLOIT_SECTION}
      />
    </div>
  );
}

export const metadata = buildPageMetadata({
  title: "Tools",
  description:
    "Cybersecurity tools reference: popular market tools, Metasploit internals, research archives, and curated Kali Linux essentials.",
  path: "/tools",
});
