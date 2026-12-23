import Link from "next/link";
import { ArrowRight, LayoutDashboard, Send, Wrench } from "lucide-react";

const CARDS = [
  { href: "/request-service", title: "Request a Service", desc: "Public enquiry form with STD code, 10-digit validation, DB duplicate protection, and 3-provider routing.", icon: Send },
  { href: "/dashboard", title: "Provider Dashboard", desc: "Live view of all 8 providers, separated service/provider views, search, filters, and SSE updates.", icon: LayoutDashboard },
  { href: "/test-tools", title: "Testing & Webhooks", desc: "Simulate 20 concurrent leads, HMAC payment webhooks, duplicate rejection, and email retries.", icon: Wrench },
];

export default function HomePage() {
  return (
    <div className="py-8 space-y-8">
      <div className="rounded-2xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-slate-900 p-8 text-white shadow-xl">
        <div className="flex flex-wrap gap-2 text-xs font-medium text-indigo-100">
          <span className="rounded-full bg-white/15 px-3 py-1">3 Services • 8 Providers</span>
          <span className="rounded-full bg-white/15 px-3 py-1">Live SSE Updates</span>
          <span className="rounded-full bg-white/15 px-3 py-1">HMAC Webhooks</span>
        </div>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Lead Generation & Automatic Distribution</h1>
        <p className="mt-2 max-w-2xl text-sm text-indigo-100/90">
          Deterministic 3-provider routing, persistent round-robin fairness, atomic monthly quotas, and real-time dashboards.
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {CARDS.map(({ href, title, desc, icon: Icon }) => (
          <Link key={href} href={href} className="group rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <Icon className="h-5 w-5" />
            </span>
            <h2 className="mt-4 text-lg font-semibold text-slate-900">{title}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{desc}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 group-hover:gap-2 transition-all">
              Open <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
