import Image from "next/image";
import Link from "next/link";
import { HeroDrift } from "@/components/site/patterns";
import { BreadcrumbJsonLd } from "@/components/json-ld";
import { cn } from "@/lib/utils";

export type HeroPhoto = { src: string; alt: string; position?: string };

/** Inner-page opening: a full-bleed photo under a navy wash, breadcrumb, section name, title, a short lead and one button. */
export function PhotoHero({
  photo,
  section,
  sectionHref,
  title,
  lead,
  cta = { label: "Talk to us", href: "/contact" },
  short,
  crumb,
}: {
  photo: HeroPhoto;
  /** The section this page sits in, shown in the breadcrumb and above the title */
  section: string;
  sectionHref?: string;
  title: string;
  lead: string;
  cta?: { label: string; href: string };
  /** A lower opening, for pages whose form or search should stay close */
  short?: boolean;
  /** Short name for this page in the breadcrumb */
  crumb?: string;
}) {
  return (
    <section
      className={cn(
        "relative isolate -mt-20 flex flex-col justify-end overflow-clip bg-navy pt-36 text-white",
        short ? "min-h-[24rem] pb-12 md:min-h-[max(24rem,45svh)] lg:pb-14" : "min-h-[32.5rem] pb-14 md:min-h-[max(32.5rem,70svh)] lg:pb-20",
      )}
    >
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: section, href: sectionHref }, ...(sectionHref ? [{ name: crumb ?? title }] : [])]} />
      <HeroDrift className="absolute inset-0 -z-20">
        <Image src={photo.src} alt={photo.alt} fill priority sizes="100vw" className="photo-kb object-cover" style={{ objectPosition: photo.position ?? "50% 50%" }} />
      </HeroDrift>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/85 via-navy/45 to-navy/0" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-navy/60 to-transparent" />

      <div className="wrap">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-x-2 text-[0.9375rem] text-white/80">
            <li>
              <Link href="/" className="hover:text-white hover:underline">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            {sectionHref ? (
              <>
                <li>
                  <Link href={sectionHref} className="hover:text-white hover:underline">
                    {section}
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li aria-current="page" className="text-white">
                  {crumb ?? title}
                </li>
              </>
            ) : (
              <li aria-current="page" className="text-white">
                {section}
              </li>
            )}
          </ol>
        </nav>
        <p className="mt-8 text-sm font-medium tracking-[0.14em] text-white/80 uppercase">{section}</p>
        <h1 data-reveal="mask" suppressHydrationWarning aria-label={title} className="mt-4 max-w-[22ch] font-serif text-[2rem] leading-[1.12] font-normal text-balance sm:text-[2.625rem] lg:text-[3.125rem]">
          {title.split(" ").map((w, i, all) => (
            <span key={i} aria-hidden>
              <span className="mw">
                <span style={{ ["--i" as string]: i }}>{w}</span>
              </span>
              {i < all.length - 1 ? " " : ""}
            </span>
          ))}
        </h1>
        <p data-reveal="up" suppressHydrationWarning style={{ ["--d" as string]: "350ms" }} className="mt-5 max-w-[40rem] text-[1.0625rem] leading-relaxed text-white/85 sm:text-lg">{lead}</p>
        <div data-reveal="up" suppressHydrationWarning style={{ ["--d" as string]: "500ms" }} className="mt-8">
          <Link
            href={cta.href}
            className="group inline-flex min-h-11 items-center justify-center gap-2.5 bg-white px-5 text-[0.9375rem] font-medium text-[#12151c] transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[#f1f2f4] active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
          >
            {cta.label}
            <span aria-hidden className="nudge text-orange-btn">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
