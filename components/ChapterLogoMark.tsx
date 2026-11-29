import Image from "next/image";

export function ChapterLogoMark({
  priority = false,
  decorative = false,
}: {
  priority?: boolean;
  decorative?: boolean;
}) {
  return (
    <span className="hero-logo-pill inline-flex max-w-full items-center justify-center rounded-full px-5 py-2">
      <Image
        src="/logos/ieee-tems-sairam.png"
        alt={decorative ? "" : "IEEE TEMS Sairam Chapter"}
        width={451}
        height={181}
        priority={priority}
        sizes="(max-width: 768px) 70vw, 240px"
        className="hero-chapter-logo"
      />
    </span>
  );
}
