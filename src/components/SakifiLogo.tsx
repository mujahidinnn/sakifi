import { SVGProps } from "react";
import { cn } from "@/lib/utils";

interface SakifiLogoProps extends SVGProps<SVGSVGElement> {
  /**
   * Tailwind class untuk mengatur ukuran (contoh: "w-24", "w-28")
   * dan warna text fill logo jika diperlukan.
   */
  className?: string;
}

export function SakifiLogo({ className, ...props }: SakifiLogoProps) {
  return (
    <svg
      viewBox="0 0 120 40"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(
        "h-auto select-none transition-colors duration-200",
        className,
      )}
      {...props}
    >
      <text
        x="0"
        y="28"
        fontFamily="'Plus Jakarta Sans', sans-serif"
        fontSize="24"
        fontWeight="800"
        letterSpacing="-0.05em"
      >
        Sakifi
        <tspan className="text-emerald-500">.</tspan>
      </text>
    </svg>
  );
}

export default SakifiLogo;
