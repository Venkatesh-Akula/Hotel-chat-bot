import type { SVGProps } from "react";

export function ShavingKitIcon(props: SVGProps<SVGSVGElement>) {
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
      <path d="M20 6.2c.2-.2.2-.6 0-.8l-2.4-2.4c-.2-.2-.6-.2-.8 0L3 16.8V21h4.2L20 6.2z" />
      <path d="m5 16-2 2" />
      <path d="M16 3.8 20.2 8" />
      <path d="M3 21l8-8" />
    </svg>
  );
}
