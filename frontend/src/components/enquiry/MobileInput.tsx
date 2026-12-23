const COUNTRIES = [
  { code: "+91", label: "IN (+91)" },
  { code: "+1", label: "US (+1)" },
  { code: "+44", label: "UK (+44)" },
  { code: "+971", label: "AE (+971)" },
  { code: "+61", label: "AU (+61)" },
  { code: "+65", label: "SG (+65)" },
];

interface Props {
  countryCode: string;
  mobileNumber: string;
  onCountryChange: (v: string) => void;
  onMobileChange: (v: string) => void;
}

export function MobileInput({ countryCode, mobileNumber, onCountryChange, onMobileChange }: Props) {
  const handleDigits = (raw: string) => {
    const digitsOnly = raw.replace(/\D/g, "").slice(0, 10);
    onMobileChange(digitsOnly);
  };

  return (
    <label className="block text-sm font-medium text-slate-700">
      Mobile Number (10 digits)
      <div className="mt-1 flex rounded-lg border border-slate-300 bg-white focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100">
        <select
          aria-label="Country Code"
          value={countryCode}
          onChange={(e) => onCountryChange(e.target.value)}
          className="rounded-l-lg border-r border-slate-200 bg-slate-50 px-2 py-2 text-xs font-medium text-slate-700 focus:outline-none"
        >
          {COUNTRIES.map((c) => (
            <option key={c.code} value={c.code}>{c.label}</option>
          ))}
        </select>
        <input
          type="tel"
          inputMode="numeric"
          maxLength={10}
          value={mobileNumber}
          onChange={(e) => handleDigits(e.target.value)}
          placeholder="9999999999"
          className="w-full rounded-r-lg px-3 py-2 text-sm text-slate-900 focus:outline-none"
        />
      </div>
    </label>
  );
}
