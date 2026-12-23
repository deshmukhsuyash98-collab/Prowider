interface Props {
  open: boolean;
  title: string;
  description: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({ open, title, description, onConfirm, onCancel }: Props) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
      <div className="animate-pop chai-card w-full max-w-md p-6 space-y-4">
        <h3 className="font-montserrat text-base font-semibold text-slate-900">{title}</h3>
        <p className="text-sm text-slate-600">{description}</p>
        <div className="flex justify-end gap-2 pt-2">
          <button type="button" onClick={onCancel} className="chai-btn-outline px-4 py-1.5 text-xs">
            Cancel
          </button>
          <button type="button" onClick={onConfirm} className="btn-tactile rounded-lg bg-rose-600 px-4 py-1.5 text-xs font-semibold text-white">
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
