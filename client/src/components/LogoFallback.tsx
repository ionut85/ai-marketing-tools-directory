import { useState } from "react";
import { isPlaceholderLogo } from "@/lib/ledger";
import { cn } from "@/lib/utils";

interface LogoFallbackProps {
  name: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeClasses = {
  sm: "h-6 w-6 text-[11px]",
  md: "h-10 w-10 text-[15px]",
  lg: "h-16 w-16 text-2xl",
};

/** The vendor's initial in Newsreader, used only when no logo is on file. */
export function LogoFallback({ name, size = "md", className }: LogoFallbackProps) {
  return (
    <div
      className={cn("ix-row__logo", sizeClasses[size], className)}
      aria-hidden="true"
      data-testid={`logo-fallback-${name.toLowerCase().replace(/\s/g, "-")}`}
    >
      {name.charAt(0).toUpperCase()}
    </div>
  );
}

/** Vendor logo at row size on a sunken tile with a hairline; the initial when there's no real logo or it fails to load. */
export function ToolLogo({ tool, size = "md" }: { tool: { name: string; logo: string | null }; size?: "md" | "lg" }) {
  const [failed, setFailed] = useState(false);
  const px = size === "lg" ? 64 : 40;
  if (failed || isPlaceholderLogo(tool.logo)) return <LogoFallback name={tool.name} size={size} />;
  return (
    <span className="ix-row__logo overflow-hidden" style={{ width: px, height: px }}>
      <img src={tool.logo!} alt="" width={px - 8} height={px - 8} className="object-contain" loading="lazy" onError={() => setFailed(true)} />
    </span>
  );
}
