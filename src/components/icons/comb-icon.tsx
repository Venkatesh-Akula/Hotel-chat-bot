import type { SVGProps } from "react";

export function CombIcon(props: SVGProps<SVGSVGElement>) {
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
      <path d="M22 14.5V18a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-3.5" />
      <path d="M20 7h-1" />
      <path d="M17 7h-1" />
      <path d="M15 7h-1" />
      <path d="M13 7h-1" />
      <path d="M11 7H9" />
      <path d="M7 7H5" />
      <path d="M20 7V5c0-1.1-.9-2-2-2H6c-1.1 0-2 .9-2 2v2" />
      <path d="M20 10v4.5" />
      <path d="M17.5 10v4.5" />
      <path d="M15 10v4.5" />
      <path d="M12.5 10v4.5" />
      <path d="M10 10v4.5" />
      <path d="M7.5 10v4.5" />
      <path d="M5 10v4.5" />
    </svg>
  );
}
