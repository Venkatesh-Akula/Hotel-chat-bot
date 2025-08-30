import type { SVGProps } from "react";

export function IronIcon(props: SVGProps<SVGSVGElement>) {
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
      <path d="M3 16h18a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1Z" />
      <path d="M9 16V9a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v7" />
      <path d="M8 7h8" />
      <path d="M9 3h6" />
    </svg>
  );
}
