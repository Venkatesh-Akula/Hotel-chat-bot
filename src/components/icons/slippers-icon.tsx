import type { SVGProps } from "react";

export function SlippersIcon(props: SVGProps<SVGSVGElement>) {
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
      <path d="M9 20V12a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v8" />
      <path d="M1 20h22" />
      <path d="M4 16h16" />
    </svg>
  );
}
