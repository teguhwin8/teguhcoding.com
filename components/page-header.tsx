import type { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  /** Short introduction under the title. */
  children?: ReactNode;
}

/** Title and introduction at the top of every page except the home page. */
export function PageHeader({ title, children }: PageHeaderProps) {
  return (
    <header className="mb-12 max-w-text">
      <h1 className="t-h1">{title}</h1>
      {children && <div className="t-lead mt-4 space-y-4 text-ink-muted">{children}</div>}
    </header>
  );
}
