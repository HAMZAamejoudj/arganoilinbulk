interface SectionDividerProps {
  /** Background color of the section above the divider. */
  from: "cream" | "gold" | "sand" | "deep";
  /** Background color of the section below the divider. */
  to: "cream" | "gold" | "sand" | "deep";
  /** Organic curve variation. */
  variant?: "wave" | "s-curve" | "asymmetric";
  /** Optional thin accent outline along the curve. */
  goldLine?: boolean;
  /** Horizontally mirror the curve. */
  flip?: boolean;
}

const CURVE_PATHS: Record<
  NonNullable<SectionDividerProps["variant"]>,
  { bottomArea: string; topArea: string; stroke: string }
> = {
  wave: {
    bottomArea: "M0 18 C340 0 480 62 850 42 S1220 8 1440 22 L1440 64 L0 64 Z",
    topArea: "M0 18 C340 0 480 62 850 42 S1220 8 1440 22 L1440 0 L0 0 Z",
    stroke: "M0 18 C340 0 480 62 850 42 S1220 8 1440 22",
  },
  "s-curve": {
    bottomArea: "M0 44 C320 58 620 6 980 20 C1180 28 1320 12 1440 16 L1440 64 L0 64 Z",
    topArea: "M0 44 C320 58 620 6 980 20 C1180 28 1320 12 1440 16 L1440 0 L0 0 Z",
    stroke: "M0 44 C320 58 620 6 980 20 C1180 28 1320 12 1440 16",
  },
  asymmetric: {
    bottomArea: "M0 12 C420 52 920 56 1440 10 L1440 64 L0 64 Z",
    topArea: "M0 12 C420 52 920 56 1440 10 L1440 0 L0 0 Z",
    stroke: "M0 12 C420 52 920 56 1440 10",
  },
};

const TONE_FILL: Record<SectionDividerProps["from"], string> = {
  cream: "var(--color-paper, #FBF8F0)",
  sand: "var(--color-band, #F4EBD4)",
  gold: "var(--color-gold, #DF9D14)",
  deep: "var(--color-deep, #2B1D06)",
};

export function SectionDivider({
  from,
  to,
  variant = "wave",
  goldLine = false,
  flip = false,
}: SectionDividerProps) {
  const { bottomArea, topArea, stroke } = CURVE_PATHS[variant];
  const overTop = from === "gold" && to !== "gold";
  const pathData = overTop ? bottomArea : topArea;
  const fill = overTop ? TONE_FILL[to] : TONE_FILL[from];

  return (
    <div
      className={`sec-divider ${overTop ? "sec-divider--over-top" : "sec-divider--over-bottom"}`}
      aria-hidden="true"
    >
      <svg
        className={`sec-divider__svg${flip ? " sec-divider__svg--flip" : ""}`}
        viewBox="0 0 1440 64"
        preserveAspectRatio="none"
      >
        <path d={pathData} fill={fill} />
        {goldLine && (
          <path
            d={stroke}
            fill="none"
            stroke="var(--color-gold-line, rgba(181, 120, 8, 0.45))"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
        )}
      </svg>
    </div>
  );
}
