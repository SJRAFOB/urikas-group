import { businessIds, sites } from "@/config/sites";

/** Les quatre bandes du logo Urikas Group. Sur fond sombre, la dernière est jaune pour rester visible. */
export function GroupStripe({ onDark = false }: { onDark?: boolean }) {
  return (
    <div aria-hidden className="flex h-1.5">
      {businessIds.map((id) => (
        <span
          key={id}
          className="flex-1"
          style={{ background: id === "construction" && !onDark ? sites[id].brandDark : sites[id].brand }}
        />
      ))}
    </div>
  );
}
