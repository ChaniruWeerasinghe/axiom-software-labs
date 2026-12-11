"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

export type ToastVariant = "success" | "info" | "warning" | "error";

interface ToastState {
  id: number;
  title: string;
  message?: string;
  variant: ToastVariant;
}

interface ToastContextValue {
  showToast: (options: {
    title: string;
    message?: string;
    variant?: ToastVariant;
    durationMs?: number;
  }) => void;
  dismissToast: () => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const VARIANT_STYLES: Record<
  ToastVariant,
  { accent: string; badgeBg: string; badgeText: string }
> = {
  success: {
    accent: "bg-[#16A34A]",
    badgeBg: "bg-[#ECFDF5]",
    badgeText: "text-[#15803D]",
  },
  info: {
    accent: "bg-[#347455]",
    badgeBg: "bg-[#EDF7F2]",
    badgeText: "text-[#285C43]",
  },
  warning: {
    accent: "bg-[#D97706]",
    badgeBg: "bg-[#FFFBEB]",
    badgeText: "text-[#B45309]",
  },
  error: {
    accent: "bg-[#DC2626]",
    badgeBg: "bg-[#FEF2F2]",
    badgeText: "text-[#B91C1C]",
  },
};

/**
 * Provides a single-toast notification manager so multiple messages never stack simultaneously.
 */
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toast, setToast] = useState<ToastState | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const dismissToast = useCallback(() => {
    try {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      setToast(null);
    } catch {
      setToast(null);
    }
  }, []);

  const showToast = useCallback(
    ({
      title,
      message,
      variant = "info",
      durationMs = 4500,
    }: {
      title: string;
      message?: string;
      variant?: ToastVariant;
      durationMs?: number;
    }) => {
      try {
        if (timerRef.current) {
          clearTimeout(timerRef.current);
          timerRef.current = null;
        }
        setToast({
          id: Date.now(),
          title,
          message,
          variant,
        });
        timerRef.current = setTimeout(() => {
          setToast(null);
          timerRef.current = null;
        }, durationMs);
      } catch {
        // Fail gracefully if timer scheduling fails
      }
    },
    []
  );

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const styles = toast ? VARIANT_STYLES[toast.variant] : VARIANT_STYLES.info;

  return (
    <ToastContext.Provider value={{ showToast, dismissToast }}>
      {children}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-[60] w-[calc(100vw-2.5rem)] max-w-sm rounded-2xl border border-[#E6E8F0] bg-white p-4 shadow-[0_20px_50px_-12px_rgba(24,28,50,0.18)] transition-all duration-200"
        >
          <div className="flex items-start gap-3">
            <span
              className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${styles.badgeBg} ${styles.badgeText}`}
              aria-hidden="true"
            >
              <span className={`h-2 w-2 rounded-full ${styles.accent}`} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[14px] font-semibold leading-snug text-[#1E202B]">
                {toast.title}
              </p>
              {toast.message && (
                <p className="mt-1 text-[13px] leading-relaxed text-[#4A4E63]">
                  {toast.message}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={dismissToast}
              aria-label="Dismiss notification"
              className="shrink-0 rounded-lg p-1 text-[#63687E] transition-colors hover:bg-[#F5F7FF] hover:text-[#1E202B]"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3.5 3.5L10.5 10.5M10.5 3.5L3.5 10.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </div>
      )}
    </ToastContext.Provider>
  );
}

/**
 * Hook for triggering system-generated UI toast notifications.
 */
export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    return {
      showToast: () => {},
      dismissToast: () => {},
    };
  }
  return ctx;
}
