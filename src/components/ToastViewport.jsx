import { X } from "lucide-react";
import { useToast } from "../context/ToastContext";

export default function ToastViewport() {
  const { toasts, dismiss } = useToast();
  return (
    <div className="toasts" aria-live="polite">
      {toasts.map((toast) => (
        <article key={toast.id} className={`toast${toast.type === "error" ? " toast--error" : ""}`}>
          <div>
            <strong>{toast.title}</strong>
            {toast.message ? <p>{toast.message}</p> : null}
          </div>
          <button type="button" aria-label="Dismiss notification" onClick={() => dismiss(toast.id)}>
            <X size={16} />
          </button>
        </article>
      ))}
    </div>
  );
}
