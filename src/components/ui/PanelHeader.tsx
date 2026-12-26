interface PanelHeaderProps {
  title: string;
  description?: string;
}

export function PanelHeader({ title, description }: PanelHeaderProps) {
  return (
    <header className="mb-5">
      <h2 className="text-2xl font-semibold tracking-tight font-stretch-[112%] sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-1 max-w-[60ch] text-sm text-pretty text-ink-2 sm:text-base">
          {description}
        </p>
      )}
    </header>
  );
}
