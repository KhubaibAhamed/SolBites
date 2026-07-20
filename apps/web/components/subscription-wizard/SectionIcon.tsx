type IconVariant =
  | "calendar"
  | "utensils"
  | "truck"
  | "leaf"
  | "star"
  | "warning"
  | "clipboard"
  | "card"
  | "sparkle"
  | "chef";

const VARIANT_STYLES: Record<IconVariant, string> = {
  calendar: "bg-primary/15 text-primary",
  utensils: "bg-secondary text-white",
  truck: "bg-mustard/35 text-ink/70",
  leaf: "bg-primary/15 text-primary",
  star: "bg-primary/15 text-primary",
  warning: "bg-primary/15 text-primary",
  clipboard: "bg-primary/15 text-primary",
  card: "bg-primary/15 text-primary",
  sparkle: "bg-ink text-mustard",
  chef: "bg-secondary text-white",
};

const ICON_PATHS: Record<IconVariant, React.ReactNode> = {
  calendar: (
    <>
      <rect x="3" y="4" width="14" height="13" rx="2" />
      <path d="M3 8h14M7 2v3M13 2v3" />
      <circle cx="13" cy="13" r="2.6" />
      <path d="M13 11.8v1.2l.8.6" strokeWidth="1.2" />
    </>
  ),
  utensils: (
    <>
      <path d="M6 2v6a1.5 1.5 0 0 0 3 0V2M6 2v16M7.5 8V2" />
      <path d="M14 2c-1.4 0-2.5 1.8-2.5 5s1.1 4.5 1.5 4.9V18" />
    </>
  ),
  truck: (
    <>
      <path d="M2 5h9v8H2z" />
      <path d="M11 8h4l3 3v2h-7z" />
      <circle cx="5.5" cy="15.5" r="1.5" />
      <circle cx="14.5" cy="15.5" r="1.5" />
    </>
  ),
  leaf: (
    <path d="M16 3C8 3 3 8 3 15c6 0 12-4 13-11-3 6-7 9-11 10" />
  ),
  star: (
    <path d="M10 2l2.2 5.6L18 9l-4.6 3.9L14.8 18 10 14.7 5.2 18l1.4-5.1L2 9l5.8-1.4L10 2z" />
  ),
  warning: (
    <>
      <path d="M10 2L1 17h18L10 2z" />
      <path d="M10 8v4" />
      <circle cx="10" cy="14.2" r="0.4" fill="currentColor" />
    </>
  ),
  clipboard: (
    <>
      <rect x="4" y="3" width="12" height="15" rx="1.5" />
      <rect x="7" y="1.5" width="6" height="3" rx="1" />
      <path d="M7 9h6M7 12.5h6M7 16h4" />
    </>
  ),
  card: (
    <>
      <rect x="2" y="4" width="16" height="12" rx="2" />
      <path d="M2 8h16" />
      <path d="M5 12.5h4" />
    </>
  ),
  sparkle: (
    <path d="M10 2l1.5 4.7L16 8l-4.5 1.3L10 14l-1.5-4.7L4 8l4.5-1.3L10 2z" />
  ),
  chef: (
    <>
      <path d="M6 8.5c0-2.6 1.8-4.7 4-4.7s4 2.1 4 4.7c1.5.2 2.5 1.3 2.5 2.7 0 1.6-1.4 2.8-3 2.8H6.5c-1.6 0-3-1.2-3-2.8 0-1.4 1-2.5 2.5-2.7z" />
      <path d="M6.5 14v3.5h7V14" />
    </>
  ),
};

export default function SectionIcon({ variant }: { variant: IconVariant }) {
  return (
    <span
      className={`inline-flex w-9 h-9 shrink-0 items-center justify-center rounded-control ${VARIANT_STYLES[variant]}`}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {ICON_PATHS[variant]}
      </svg>
    </span>
  );
}
