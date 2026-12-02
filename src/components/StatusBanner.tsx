import type { ReactNode } from 'react';
import { AlertCircle, CheckCircle2, Info } from 'lucide-react';

type BannerVariant = 'info' | 'success' | 'error';

interface StatusBannerProps {
  variant: BannerVariant;
  title?: string;
  children: ReactNode;
  action?: ReactNode;
}

const VARIANT_STYLES: Record<BannerVariant, string> = {
  info: 'border-control-border bg-paper text-aubergine',
  success: 'border-success bg-paper text-success',
  error: 'border-error bg-paper text-error',
};

export function StatusBanner({
  variant,
  title,
  children,
  action,
}: StatusBannerProps) {
  const Icon =
    variant === 'success'
      ? CheckCircle2
      : variant === 'error'
        ? AlertCircle
        : Info;

  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      aria-live={variant === 'error' ? 'assertive' : 'polite'}
      className={`rounded-[10px] border p-4 text-sm flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between ${VARIANT_STYLES[variant]}`}
    >
      <div className="flex items-start gap-3">
        <Icon className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-0.5">
          {title && <p className="font-semibold">{title}</p>}
          <div className="text-aubergine">{children}</div>
        </div>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
