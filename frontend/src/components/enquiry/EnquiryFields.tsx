import { MobileInput } from "./MobileInput";

interface Props {
  values: { customerName: string; countryCode: string; mobileNumber: string; city: string; serviceCode: string; description: string };
  onChange: (field: string, value: string) => void;
}

const INPUT_CLS = "mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100";

export function EnquiryFields({ values, onChange }: Props) {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium text-slate-700">
          Customer Name
          <input className={INPUT_CLS} value={values.customerName} onChange={(e) => onChange("customerName", e.target.value)} placeholder="Suyash Deshmukh" />
        </label>
        <MobileInput
          countryCode={values.countryCode}
          mobileNumber={values.mobileNumber}
          onCountryChange={(v) => onChange("countryCode", v)}
          onMobileChange={(v) => onChange("mobileNumber", v)}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium text-slate-700">
          City
          <input className={INPUT_CLS} value={values.city} onChange={(e) => onChange("city", e.target.value)} placeholder="Bengaluru" />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Service Type
          <select className={INPUT_CLS} value={values.serviceCode} onChange={(e) => onChange("serviceCode", e.target.value)}>
            <option value="">Select a service...</option>
            <option value="service-1">Service 1</option>
            <option value="service-2">Service 2</option>
            <option value="service-3">Service 3</option>
          </select>
        </label>
      </div>
      <label className="block text-sm font-medium text-slate-700">
        Description of Requirement
        <textarea rows={3} className={INPUT_CLS} value={values.description} onChange={(e) => onChange("description", e.target.value)} placeholder="Describe your service requirement..." />
      </label>
    </div>
  );
}
