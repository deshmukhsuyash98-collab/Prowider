import { EnquiryForm } from "@/components/enquiry/EnquiryForm";

export default function RequestServicePage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6 py-10 sm:py-14">
      <div className="space-y-2 text-center">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
          Request a <span className="chai-highlight">service</span>
        </h1>
        <p className="text-sm text-slate-600">
          Submit your enquiry below and our system will route it to 3 eligible providers.
        </p>
      </div>
      <EnquiryForm />
    </div>
  );
}
