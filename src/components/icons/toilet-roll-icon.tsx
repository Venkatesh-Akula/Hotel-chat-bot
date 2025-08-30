import type { SVGProps } from "react";

export function ToiletRollIcon(props: SVGProps<SVGSVGElement>) {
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
      <path d="M4 22h16" />
      <path d="M12 11a4 4 0 0 1-4-4 4 4 0 0 1 8 0 4 4 0 0 1-4 4Z" />
      <path d="M12 11v11" />
      <path d="M16 22H8" />
      <path d="M16 11a4 4 0 0 0-8 0" />
      <path d="M12 2v5" />
    </svg>
  );
}
