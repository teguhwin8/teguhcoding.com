import type { Services } from "@/lib/cms";
import { splitServiceName } from "@/lib/services";

export function PriceList({ items }: { items: Services["groups"][number]["items"] }) {
  return (
    <dl className="border-t border-line">
      {items.map((item) => {
        const { title, detail } = splitServiceName(item.name);
        return (
          <div
            key={item.key}
            className="grid gap-x-8 gap-y-2 border-b border-line py-4 sm:grid-cols-[1fr_auto] sm:items-baseline"
          >
            <dt>
              <span className="t-h3 block">{title}</span>
              {detail && <span className="t-small block max-w-text text-ink-muted">{detail}</span>}
            </dt>
            <dd className="t-label tabular-nums sm:max-w-xs sm:text-right">{item.price}</dd>
          </div>
        );
      })}
    </dl>
  );
}
