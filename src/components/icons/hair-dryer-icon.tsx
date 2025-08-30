import type { SVGProps } from "react";

export function HairDryerIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M14 6h.01" />
      <path d="M17 6h.01" />
      <path d="M14 9h.01" />
      <path d="M17 9h.01" />
      <path d="M2 12v3a4 4 0 0 0 4 4h5a4 4 0 0 0 4-4v-3" />
      <path d="M4 12V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4" />
      <path d="M11 19v-3" />
    </svg>
  );
}
