import Link from "next/link";

const SECTIONS = [
  {
    title: "Platform",
    links: [
      { label: "Home", href: "/" },
      { label: "Request service", href: "/request-service" },
      { label: "Provider dashboard", href: "/dashboard" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Service 1", href: "/dashboard/service/service-1" },
      { label: "Service 2", href: "/dashboard/service/service-2" },
      { label: "Service 3", href: "/dashboard/service/service-3" },
    ],
  },
  {
    title: "Operations",
    links: [
      { label: "Test tools", href: "/test-tools" },
      { label: "Provider 1", href: "/dashboard/provider-1" },
      { label: "Provider 5", href: "/dashboard/provider-5" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative z-10 mx-auto mt-10 w-full max-w-6xl px-6 py-6 font-montserrat sm:px-12 before:absolute before:top-0 before:left-1/2 before:h-px before:w-full before:max-w-[1440px] before:-translate-x-1/2 before:opacity-20 before:[mask-image:linear-gradient(90deg,transparent_0%,black_40%,black_60%,transparent_100%)] before:bg-amber-600">
      <div className="flex flex-col justify-between gap-8 lg:flex-row">
        <div className="flex flex-col justify-between space-y-3 lg:max-w-xs">
          <div className="space-y-2">
            <Link href="/" className="inline-flex items-center gap-2 font-onest font-semibold text-slate-900">
              <img src="/logo.png" alt="Prowider" className="h-7 w-7 rounded-lg" />
              <span>Prowider</span>
            </Link>
            <p className="text-sm tracking-tight text-slate-600">Deterministic lead routing and distribution.</p>
          </div>
          <p className="text-xs text-slate-500">© {new Date().getFullYear()} Prowider. All rights reserved.</p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {SECTIONS.map((sec) => (
            <nav key={sec.title} aria-label={sec.title} className="flex flex-col space-y-3">
              <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-900">{sec.title}</h2>
              <ul className="space-y-2.5 text-sm text-slate-500">
                {sec.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="transition-colors duration-200 hover:text-orange-500">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
    </footer>
  );
}
