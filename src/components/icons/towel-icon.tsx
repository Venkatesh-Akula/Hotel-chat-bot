import type { SVGProps } from "react";

export function TowelIcon(props: SVGProps<SVGSVGElement>) {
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
      <path d="M2 12a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Z" />
      <path d="M2 12h20" />
      <path d="M6 12v-2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2" />
      <path d="M18 12V6" />
      <path d="M6 12V6" />
    </svg>
  );
}
