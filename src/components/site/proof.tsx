/** The one client quote we have permission to show, and the organizations we work with. */
import Image from "next/image";
import { cn } from "@/lib/utils";

const partners = [
  { name: "North Dakota State University", src: "/ndsu.png", w: 1900, h: 900 },
  { name: "North Dakota Department of Transportation", src: "/nddot.jpg", w: 350, h: 102 },
  { name: "U.S. National Science Foundation", src: "/usnsf.jpg", w: 1200, h: 630 },
  { name: "Sustein", src: "/sustein.png", w: 391, h: 133 },
  { name: "Farms", src: "/farms.avif", w: 196, h: 90 },
];

export function Testimonial({ className }: { className?: string }) {
  return (
    <figure className={cn("grid gap-10 lg:grid-cols-12 lg:items-center", className)}>
      <div className="relative aspect-[4/3] overflow-hidden lg:col-span-4">
        <Image src="/media/site/elijah.webp" alt="Elijah Kofi Osei" fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover object-top" />
      </div>
      <div className="lg:col-span-8">
        <blockquote className="font-serif text-[1.625rem] leading-[1.35] text-ink sm:text-[2rem]">
          &ldquo;The quality of research and technological innovation from InfiniCity Labs consistently exceeds expectations. Their asset management solutions have
          set new standards for infrastructure monitoring and maintenance optimization.&rdquo;
        </blockquote>
        <figcaption className="mt-8 border-l-2 border-orange pl-4">
          <span className="block text-lg font-semibold text-ink">Elijah Kofi Osei</span>
          <span className="block text-base text-ink-2">The Greyspaces Ltd.</span>
        </figcaption>
      </div>
    </figure>
  );
}

/** The partner logo row is hidden for now. Set to true to show it again on every page that uses it. */
export const SHOW_PARTNERS = false;

export function Partners({ className }: { className?: string }) {
  if (!SHOW_PARTNERS) return null;
  return (
    <div className={cn("border-t border-ink/15 pt-12", className)}>
      <h3 className="max-w-[40rem] text-xl font-semibold text-ink">We work with universities, government agencies and research organizations</h3>
      <ul className="mt-10 grid grid-cols-2 gap-px bg-rule sm:grid-cols-3 lg:grid-cols-5">
        {partners.map((p) => (
          <li key={p.name} className="flex h-32 items-center justify-center bg-white px-6">
            <Image src={p.src} alt={p.name} width={p.w} height={p.h} className="max-h-16 w-auto max-w-full object-contain" sizes="12rem" />
          </li>
        ))}
      </ul>
    </div>
  );
}
