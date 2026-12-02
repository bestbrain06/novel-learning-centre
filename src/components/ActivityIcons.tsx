import type { SVGProps } from "react";

const base = {
  width: 32,
  height: 32,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

type P = SVGProps<SVGSVGElement>;

export const Basketball = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2v20M2 12h20M5 5c3 3 3 11 0 14M19 5c-3 3-3 11 0 14" />
  </svg>
);

export const Football = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 8.5l3.2 2.3-1.2 3.7h-4l-1.2-3.7zM12 8.5V2.3M15.2 10.8l6.3-2M14 14.5l3.5 5M10 14.5l-3.5 5M8.8 10.8l-6.3-2" />
  </svg>
);

export const TableTennis = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="10" cy="10" r="6.5" />
    <path d="M14.8 14.8l5.4 5.4" />
    <circle cx="19" cy="5" r="1.8" />
  </svg>
);

export const Swimming = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="17" cy="5.5" r="2" />
    <path d="M3 12.5l6-3.5 4 2 3.5-3.5" />
    <path d="M2 18q1.5-2 3 0t3 0t3 0t3 0t3 0M2 22q1.5-2 3 0t3 0t3 0t3 0t3 0" />
  </svg>
);
