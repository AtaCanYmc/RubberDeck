import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface KeyProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: ReactNode;
  label: string;
  /** What the computer receives, such as "F5". */
  hint?: string;
  primary?: boolean;
  /** "stack" centers icon over label; "row" suits wide, short keys. */
  layout?: 'stack' | 'row';
}

/** A segment of a `.deck` body that sends one command when pressed. */
export function Key({
  icon,
  label,
  hint,
  primary = false,
  layout = 'stack',
  className = '',
  ...props
}: KeyProps) {
  const arrange =
    layout === 'stack'
      ? 'flex-col justify-center gap-2 px-2 text-center'
      : 'justify-start gap-3.5 px-5 text-left';

  return (
    <button
      type="button"
      className={`key key-send flex min-w-0 items-center ${primary ? 'key-primary' : ''} ${arrange} ${className}`}
      {...props}
    >
      {icon}
      <span className="min-w-0">
        <span className="block text-sm font-semibold text-balance hyphens-auto break-words">{label}</span>
        {hint && <span className="mt-0.5 block text-xs opacity-75">{hint}</span>}
      </span>
    </button>
  );
}
