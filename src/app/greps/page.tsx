import Link from "next/link";

import { GrepsLedger } from "@/components/greps-ledger";
import { IndexHero } from "@/components/index-hero";
import { getGrepPosts } from "@/lib/content";
import { buildPageMetadata } from "@/lib/metadata";

export default function GrepsPage() {
  const posts = getGrepPosts();

  return (
    <div>
      <IndexHero eyebrow="Community Index" title="GREPS" />

      <div className="cell border-x-0 px-6 py-4 md:px-10">
        <p className="max-w-3xl font-serif text-base italic leading-relaxed text-white/60 md:text-lg">
          Third-party models indexed from Hugging Face — including releases from
          research labs such as Kanti Labs — for security research inquiry.
          OFFSITE.DARK does not upload, release, or endorse these artifacts — we
          track what the community publishes and ask whether it has research
          value.
        </p>
        <p className="mt-3">
          <Link
            href="/research?category=ai"
            className="meta hover:text-white"
          >
            → Read AI security &amp; abliteration research
          </Link>
        </p>
      </div>

      <GrepsLedger
        posts={posts.map(
          ({
            slug,
            title,
            date,
            excerpt,
            author,
            category,
            tags,
            hfModelId,
            hfUrl,
            downloads,
            likes,
            pipelineTag,
          }) => ({
            slug,
            title,
            date,
            excerpt,
            author,
            category,
            tags,
            hfModelId,
            hfUrl,
            downloads,
            likes,
            pipelineTag,
          }),
        )}
      />
    </div>
  );
}

export const metadata = buildPageMetadata({
  title: "Greps",
  description:
    "Community Hugging Face uploads indexed for security research inquiry.",
  path: "/greps",
});
