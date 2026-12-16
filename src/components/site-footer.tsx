import Link from "next/link";
import { Logo } from "@/components/logo";
import { platforms, services } from "@/content/catalog";
import { site } from "@/content/site";
import { CookieSettingsLink } from "@/components/cookie-consent";

const company = [
  { label: "About us", href: "/about" },
  { label: "Our approach", href: "/approach" },
  { label: "Who we serve", href: "/who-we-serve" },
  { label: "Research", href: "/research" },
  { label: "Contact", href: "/contact" },
  { label: "Request a demo", href: "/request-a-demo" },
];

const linkCls = "text-[0.9375rem] leading-snug text-white/75 underline-offset-4 transition-colors hover:text-white hover:underline";

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-navy text-white">
      <div className="wrap pt-16 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-6 max-w-[34ch] text-[0.9375rem] leading-relaxed text-white/70">
              Roadway data collection, AI-driven analysis and engineering services for transportation agencies and municipalities.
            </p>
            <dl className="mt-8 space-y-4 text-[0.9375rem]">
              <div>
                <dt className="text-sm text-white/50">Email</dt>
                <dd>
                  <a href={`mailto:${site.email}`} className="font-semibold text-white underline decoration-orange decoration-2 underline-offset-4">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-white/50">Office</dt>
                <dd className="text-white/80">Fargo, North Dakota</dd>
              </div>
              <div>
                <dt className="text-sm text-white/50">Hours</dt>
                <dd className="text-white/80">Mon to Fri, 8:00 AM to 5:00 PM CT</dd>
              </div>
            </dl>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h2 className="text-sm font-semibold text-white">
                <Link href="/services" className="hover:underline">
                  Services
                </Link>
              </h2>
              <ul className="mt-5 space-y-3">
                {services.map((s) => (
                  <li key={s.href}>
                    <Link href={s.href} className={linkCls}>
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-white">
                <Link href="/platforms" className="hover:underline">
                  Platforms
                </Link>
              </h2>
              <ul className="mt-5 space-y-3">
                {platforms.map((p) => (
                  <li key={p.href}>
                    <Link href={p.href} className={linkCls}>
                      {p.name}
                      {p.fullName && <span className="sr-only">, {p.fullName}</span>}
                    </Link>
                  </li>
                ))}
                <li className="pt-2">
                  <a href="https://app.infinicitylabs.org" className={linkCls}>
                    Sign in
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-white">Company</h2>
              <ul className="mt-5 space-y-3">
                {company.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={linkCls}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 py-8 text-sm text-white/55 md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} InfiniCity Labs.</span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {site.social.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {s.name}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
            <Link href="/privacy" className="hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
            <CookieSettingsLink className="cursor-pointer hover:text-white" />
          </div>
        </div>
      </div>
    </footer>
  );
}
