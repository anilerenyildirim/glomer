import { cn } from "@/lib/utils";

type ImageSlotProps = {
  /** Intended final asset path, e.g. "/images/hero.jpg". Shown as the label. */
  src: string;
  /** Aspect ratio, e.g. "16 / 9" (CSS aspect-ratio syntax). */
  ratio?: string;
  /** Optional human note about what belongs here. */
  note?: string;
  tone?: "light" | "dark" | "emerald";
  className?: string;
};

const TONES: Record<NonNullable<ImageSlotProps["tone"]>, string> = {
  light: "bg-[#e9ede9] text-secondary-ink border-hairline",
  dark: "bg-[#141a18] text-on-dark-muted border-hairline-dark",
  emerald: "bg-emerald-tint text-emerald border-emerald/20",
};

/**
 * A named placeholder for a real image that arrives later. Renders a flat
 * tinted block at the target aspect ratio, labelled with the intended file
 * path and ratio, so every slot is self-documenting on screen.
 */
export function ImageSlot({
  src,
  ratio = "16 / 9",
  note,
  tone = "light",
  className,
}: ImageSlotProps) {
  return (
    <div
      style={{ aspectRatio: ratio }}
      className={cn(
        "flex w-full flex-col items-center justify-center gap-1 overflow-hidden rounded-lg border border-dashed p-4 text-center",
        TONES[tone],
        className,
      )}
      role="img"
      aria-label={note ? `Görsel yeri: ${note}` : `Görsel yeri: ${src}`}
    >
      <span className="font-mono text-xs opacity-80 break-all">{src}</span>
      <span className="text-[0.7rem] uppercase tracking-widest opacity-60">
        {ratio.replace(/\s/g, "")}
      </span>
      {note && <span className="mt-1 text-xs opacity-70">{note}</span>}
    </div>
  );
}
