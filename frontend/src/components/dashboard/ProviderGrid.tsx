import type { ProviderData } from "@/lib/types";
import { ProviderCard } from "./ProviderCard";

interface Props {
  providers: ProviderData[];
  onPageChange: (p: number) => void;
}

export function ProviderGrid({ providers, onPageChange }: Props) {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {providers.map((provider) => (
        <ProviderCard key={provider._id} provider={provider} onPageChange={onPageChange} />
      ))}
    </div>
  );
}
