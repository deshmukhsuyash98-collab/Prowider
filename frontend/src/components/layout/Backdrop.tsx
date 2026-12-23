export function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <img
        data-chai-backdrop=""
        src="/chaiui/background.svg"
        alt=""
        fetchPriority="high"
        decoding="async"
        className="chai-backdrop absolute top-0 left-1/2 w-[2842px] max-w-none -translate-x-1/2 select-none [mask-image:linear-gradient(to_bottom,#000_55%,transparent)]"
      />
    </div>
  );
}
