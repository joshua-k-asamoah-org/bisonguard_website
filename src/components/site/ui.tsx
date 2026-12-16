/**
 * Building blocks for the site's pages: section grounds, headings, buttons,
 * framed product screenshots and lists. Colours follow the 60/30/10 rule:
 * white and light grey grounds, navy sections and text, one orange accent.
 */
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { RiseIn, ScaleIn, StaggerList } from "@/components/site/motion-bits";

export type Tone = "white" | "mist" | "navy";

const toneClass: Record<Tone, string> = {
  white: "bg-paper text-ink [color-scheme:light]",
  mist: "bg-mist text-ink [color-scheme:light]",
  navy: "bg-navy text-white",
};

/** A full-width band of the page on one ground colour. */
export function Section({
  tone = "white",
  id,
  className,
  inner,
  children,
  labelledBy,
}: {
  tone?: Tone;
  id?: string;
  className?: string;
  /** Classes for the inner .wrap */
  inner?: string;
  children: React.ReactNode;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("py-20 lg:py-28", toneClass[tone], className)}>
      <RiseIn className={cn("wrap", inner)}>{children}</RiseIn>
    </section>
  );
}

/** Large section heading in Arvo. */
export function H2({ id, children, className }: { id?: string; children: React.ReactNode; className?: string }) {
  if (typeof children === "string") {
    const words = children.split(" ");
    return (
      <h2 id={id} className={cn("t-h2 max-w-[22ch]", className)} data-reveal="mask" suppressHydrationWarning aria-label={children}>
        {words.map((w, i) => (
          <span key={i} aria-hidden>
            <span className="mw">
              <span style={{ ["--i" as string]: i }}>{w}</span>
            </span>
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </h2>
    );
  }
  return (
    <h2 id={id} className={cn("t-h2 max-w-[22ch]", className)}>
      {children}
    </h2>
  );
}

/** Small heading for items inside a section, in Plex Sans. */
export function H3({ children, className }: { children: React.ReactNode; className?: string }) {
  return <h3 className={cn("text-[1.25rem] leading-snug font-semibold tracking-[-0.01em]", className)}>{children}</h3>;
}

/** Intro paragraph under a heading. Muted for its ground. */
export function Lead({ children, className, tone = "white" }: { children: React.ReactNode; className?: string; tone?: Tone }) {
  return (
    <p className={cn("max-w-[44rem] text-[1.0625rem] leading-relaxed sm:text-lg", tone === "navy" ? "text-white/75" : "text-ink-2", className)}>
      {children}
    </p>
  );
}

/** Body copy colour for a ground. */
export const muted = (tone: Tone) => (tone === "navy" ? "text-white/70" : "text-ink-2");
export const rule = (tone: Tone) => (tone === "navy" ? "border-white/15" : "border-rule");

type ButtonKind = "orange" | "white" | "outline-dark" | "outline-light";

const buttonKind: Record<ButtonKind, string> = {
  orange: "bg-orange-btn text-white hover:bg-orange-btn-hover focus-visible:outline-ink",
  white: "bg-white text-ink hover:bg-[#eceef1] focus-visible:outline-white",
  "outline-dark": "border border-ink/25 text-ink hover:border-ink/60 focus-visible:outline-ink",
  "outline-light": "border border-white/40 text-white hover:border-white focus-visible:outline-white",
};

/** The site's button: same height, padding and weight as "Request a demo" in the header. */
export function Button({
  href,
  kind = "orange",
  children,
  className,
}: {
  href: string;
  kind?: ButtonKind;
  children: React.ReactNode;
  className?: string;
}) {
  const external = href.startsWith("http");
  const cls = cn(
    "group inline-flex min-h-11 items-center justify-center gap-2.5 px-5 text-[0.9375rem] font-semibold whitespace-nowrap transition-[background-color,border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-12px_rgb(18_21_28/0.5)] active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none",
    buttonKind[kind],
    className,
  );
  const inner = (
    <>
      {children}
      <span aria-hidden className="nudge">
        →
      </span>
    </>
  );
  return external ? (
    <a href={href} className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

/** Underlined text link with an arrow. */
export function TextLink({
  href,
  children,
  tone = "white",
  className,
}: {
  href: string;
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-semibold transition-colors",
        tone === "navy" ? "text-white" : "text-ink",
        className,
      )}
    >
      <span className="ulink">{children}</span>
      <span aria-hidden className="nudge text-orange">
        →
      </span>
    </Link>
  );
}

/** A list with small orange square markers. */
export function Ticks({ items, tone = "white", className }: { items: React.ReactNode[]; tone?: Tone; className?: string }) {
  return (
    <StaggerList className={cn("space-y-3", className)}>
      {items.map((it, i) => (
        <div key={i} className={cn("pl-6 text-[0.9375rem] leading-relaxed sm:text-base", tone === "navy" ? "text-white/80" : "text-ink-2")}>
          <span aria-hidden className="absolute top-[0.6em] left-0 h-1.5 w-1.5 bg-orange" />
          {it}
        </div>
      ))}
    </StaggerList>
  );
}

/** "What you receive" box for a service. */
export function Deliverables({ children, tone = "white", className }: { children: React.ReactNode; tone?: Tone; className?: string }) {
  return (
    <div className={cn("border-l-2 border-orange py-1 pl-5", className)}>
      <p className={cn("text-sm font-semibold", tone === "navy" ? "text-white" : "text-ink")}>What you receive</p>
      <p className={cn("mt-1 text-[0.9375rem] leading-relaxed", tone === "navy" ? "text-white/75" : "text-ink-2")}>{children}</p>
    </div>
  );
}

/**
 * A real product screenshot in a thin browser frame. Set `width`/`height` to the
 * image's natural size so it never stretches.
 */
export function BrowserFrame({
  src,
  alt,
  width,
  height,
  title,
  tone = "white",
  priority,
  className,
  sizes = "(min-width: 1024px) 60vw, 100vw",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Text in the frame's top bar, such as the app and page name */
  title?: string;
  tone?: Tone;
  priority?: boolean;
  className?: string;
  sizes?: string;
}) {
  return (
    <figure className={className} data-title={title}>
      <div className={cn("overflow-hidden border shadow-frame", tone === "navy" ? "border-white/15 bg-navy-2" : "border-rule bg-white")}>
        <div className={cn("flex h-8 items-center gap-1.5 border-b px-3", tone === "navy" ? "border-white/10 bg-navy-3" : "border-rule bg-mist")}>
          <span aria-hidden className={cn("h-2 w-2 rounded-full", tone === "navy" ? "bg-white/25" : "bg-ink/20")} />
          <span aria-hidden className={cn("h-2 w-2 rounded-full", tone === "navy" ? "bg-white/25" : "bg-ink/20")} />
          <span aria-hidden className={cn("h-2 w-2 rounded-full", tone === "navy" ? "bg-white/25" : "bg-ink/20")} />
        </div>
        <ScaleIn>
          <Image src={src} alt={alt} width={width} height={height} sizes={sizes} priority={priority} className="block h-auto w-full" />
        </ScaleIn>
      </div>
    </figure>
  );
}

/** A photo or field frame without browser chrome. */
export function Shot({
  src,
  alt,
  width,
  height,
  className,
  imgClassName,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  tone?: Tone;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <figure className={className}>
      <ScaleIn>
        <Image src={src} alt={alt} width={width} height={height} sizes={sizes} priority={priority} className={cn("block h-auto w-full", imgClassName)} />
      </ScaleIn>
    </figure>
  );
}

/**
 * Opening of an inner page: navy band under the transparent header, with the
 * page title, a lead, optional actions and an optional element on the right.
 */
export function PageOpening({
  title,
  lead,
  actions,
  aside,
  crumbs,
  className,
}: {
  title: string;
  lead?: React.ReactNode;
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  crumbs?: { label: string; href: string }[];
  className?: string;
}) {
  return (
    <section className={cn("-mt-20 bg-navy pt-20 text-white", className)}>
      <div className={cn("wrap grid gap-12 pt-14 pb-16 lg:pt-20 lg:pb-24", aside && "lg:grid-cols-12 lg:items-center")}>
        <div className={cn(aside && "lg:col-span-6")}>
          {crumbs && (
            <nav aria-label="Breadcrumb" className="mb-8 text-sm text-white/60">
              <ol className="flex flex-wrap items-center gap-2">
                {crumbs.map((c) => (
                  <li key={c.href} className="flex items-center gap-2">
                    <Link href={c.href} className="underline-offset-4 hover:text-white hover:underline">
                      {c.label}
                    </Link>
                    <span aria-hidden>/</span>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <h1 className="t-h1 max-w-[18ch]">{title}</h1>
          {lead && <p className="mt-6 max-w-[38rem] text-[1.0625rem] leading-relaxed text-white/80 sm:text-lg">{lead}</p>}
          {actions && <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">{actions}</div>}
        </div>
        {aside && <div className="lg:col-span-6">{aside}</div>}
      </div>
    </section>
  );
}

/** Closing call to action: Request a demo and Talk to us. */
export function ClosingCta({
  title = "Ready to start your next project?",
  lead = "Tell us about your network, your schedule and the data you need. We will reply with a plan and a quote.",
}: {
  title?: string;
  lead?: string;
}) {
  return (
    <section aria-labelledby="closing-title" className="bg-navy py-20 text-white lg:py-24">
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <H2 id="closing-title" className="max-w-[20ch]">
            {title}
          </H2>
          <p data-reveal="up" suppressHydrationWarning style={{ ["--d" as string]: "250ms" }} className="mt-5 max-w-[40rem] text-[1.0625rem] leading-relaxed text-white/75 sm:text-lg">{lead}</p>
        </div>
        <div data-reveal="up" suppressHydrationWarning style={{ ["--d" as string]: "400ms" }} className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
          <Button href="/request-a-demo">Request a demo</Button>
          <Button href="/contact" kind="outline-light">
            Talk to us
          </Button>
        </div>
      </div>
    </section>
  );
}
