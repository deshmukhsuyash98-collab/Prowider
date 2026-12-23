import Link from "next/link";

interface TabItem {
  label: string;
  href: string;
  active?: boolean;
}

export function ChaiTabs({ items, variant = "line" }: { items: TabItem[]; variant?: "line" | "segmented" }) {
  if (variant === "segmented") {
    return (
      <div className="inline-flex flex-wrap gap-1 rounded-lg border border-slate-200/80 bg-slate-50 p-1">
        {items.map((item) => (
          <Link key={item.href} href={item.href} className={`rounded-md px-3 py-1 font-montserrat text-xs font-medium transition ${item.active ? "chai-nav-active" : "text-slate-600 hover:text-orange-500"}`}>
            {item.label}
          </Link>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-5 border-b border-slate-200/80">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={`border-b-2 pb-2 font-montserrat text-xs font-semibold transition-colors ${
            item.active ? "border-orange-500 text-slate-900" : "border-transparent text-slate-500 hover:text-orange-500"
          }`}
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
}
