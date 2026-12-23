import Link from "next/link";
import { ArrowUpRight, LayoutDashboard, Send, Wrench } from "lucide-react";
import { AnimatedBadge } from "@/components/layout/AnimatedBadge";
import { RotatingWord } from "@/components/layout/RotatingWord";

const CARDS = [
  { href: "/request-service", title: "Request a service", desc: "Public enquiry form with STD code, 10-digit validation, DB duplicate protection, and 3-provider routing.", icon: Send },
  { href: "/dashboard", title: "Provider dashboard", desc: "Live view of all 8 providers, separated service and provider views, search, filters, and SSE updates.", icon: LayoutDashboard },
  { href: "/test-tools", title: "Testing and webhooks", desc: "Simulate 20 concurrent leads, HMAC payment webhooks, duplicate rejection, and email retries.", icon: Wrench },
];

export default function HomePage() {
  return (
    <div className="py-8 space-y-12">
      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <AnimatedBadge text="3 services, 8 providers, live SSE" />
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight leading-[1.1] text-slate-900">
            Lead generation and <RotatingWord words={["automatic distribution", "fair round-robin", "real-time routing"]} />
          </h1>
          <p className="max-w-xl text-base text-slate-600">
            Deterministic 3-provider routing, persistent round-robin fairness, and <span className="chai-highlight">real-time dashboards</span>.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link href="/request-service" className="chai-btn-solid inline-flex items-center gap-2 px-5 py-2.5 text-sm">
              Submit enquiry <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link href="/dashboard" className="chai-btn-outline inline-flex items-center gap-2 px-5 py-2.5 text-sm">
              Open dashboard <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
        <div className="lg:col-span-5">
          <img src="/illustrations/hero-routing.svg" alt="3-provider lead routing illustration" className="w-full rounded-2xl transition-transform duration-300 hover:scale-[1.02]" />
        </div>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {CARDS.map(({ href, title, desc, icon: Icon }) => (
          <Link key={href} href={href} className="chai-card group p-6 sm:opacity-90 hover:opacity-100">
            <Icon className="h-5 w-5 text-slate-700" />
            <h2 className="mt-4 font-montserrat text-lg font-semibold text-slate-900">{title}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{desc}</p>
            <span className="mt-5 inline-flex items-center gap-1 font-montserrat text-xs font-semibold text-slate-900 group-hover:text-orange-500 transition-colors">
              Open <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
