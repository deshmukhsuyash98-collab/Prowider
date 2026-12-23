import { EnquiryForm } from "@/components/enquiry/EnquiryForm";

export default function RequestServicePage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6 py-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Request a Service</h1>
        <p className="mt-1 text-sm text-slate-600">
          Submit your enquiry below. Our system automatically routes your request to 3 eligible providers.
        </p>
      </div>
      <EnquiryForm />
    </div>
  );
}

