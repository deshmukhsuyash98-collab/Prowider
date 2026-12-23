import { CheckCircle2, AlertCircle } from "lucide-react";

interface Props {
  error: string | null;
  result: { allocated: boolean; providers: string[]; pendingReason?: string | null } | null;
}

export function EnquiryResult({ error, result }: Props) {
  if (error) {
    return (
      <div className="animate-pop flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-800">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
        <span>{error}</span>
      </div>
    );
  }
  if (!result) return null;

  return (
    <div className={`animate-pop flex items-start gap-2.5 rounded-xl border p-3.5 text-sm ${result.allocated ? "border-emerald-200 bg-emerald-50 text-emerald-900" : "border-amber-200 bg-amber-50 text-amber-900"}`}>
      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
      <div>
        <p className="font-medium">
          {result.allocated ? `Enquiry submitted & distributed to ${result.providers.join(", ")}` : "Enquiry saved as Pending Allocation"}
        </p>
        {result.pendingReason && <p className="mt-0.5 text-xs">{result.pendingReason}</p>}
      </div>
    </div>
  );
}
