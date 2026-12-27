interface HistoryItemProps {
  period: string;
  title: string;
  place: string;
  description?: string;
  tags?: string[];
  /** Heading level that fits the page: h3 inside a section, h2 directly under the page title. */
  heading?: "h2" | "h3";
}

/** One row of work experience or education: period on the left, details on the right. */
export function HistoryItem({
  period,
  title,
  place,
  description,
  tags = [],
  heading: Heading = "h3",
}: HistoryItemProps) {
  return (
    <article className="grid gap-x-8 gap-y-2 border-t border-line py-6 md:grid-cols-[220px_1fr]">
      <p className="t-small text-ink-subtle md:pt-0.5">{period}</p>
      <div className="max-w-text space-y-3">
        <div>
          <Heading className="t-h3">{title}</Heading>
          <p className="t-small text-ink-muted">{place}</p>
        </div>
        {description && <p className="t-small text-ink-muted">{description}</p>}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
