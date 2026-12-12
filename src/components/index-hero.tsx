type IndexHeroProps = {
  eyebrow: string;
  title: string;
};

/** Red full-bleed index masthead shared by research/signals/greps/tools. */
export function IndexHero({ eyebrow, title }: IndexHeroProps) {
  return (
    <div className="bg-red px-4 py-6 md:px-8">
      <p className="meta text-black/60">{eyebrow}</p>
      <h1 className="font-display text-[clamp(3rem,10vw,7rem)] leading-none text-black">
        {title}
      </h1>
    </div>
  );
}
