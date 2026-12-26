import { businessIds, sites } from "@/config/sites";

/** Une bande par société, dans la même couleur que sa case du pied de page. */
export function GroupStripe() {
  return (
    <div aria-hidden className="flex h-1.5">
      {businessIds.map((id) => (
        <span key={id} className="flex-1" style={{ background: sites[id].tile }} />
      ))}
    </div>
  );
}
