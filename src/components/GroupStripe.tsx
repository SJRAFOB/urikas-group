import { businessIds, sites } from "@/config/sites";

/** Les quatre bandes du logo Urikas Group, en haut de chaque site. */
export function GroupStripe() {
  return (
    <div aria-hidden className="flex h-1.5">
      {businessIds.map((id) => (
        <span
          key={id}
          className="flex-1"
          style={{ background: id === "construction" ? sites[id].brandDark : sites[id].brand }}
        />
      ))}
    </div>
  );
}
