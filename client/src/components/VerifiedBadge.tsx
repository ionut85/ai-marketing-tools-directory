import { Link } from "wouter";
import { Check } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { formatVerifiedDate, isVerified, verifiedExplanation } from "@/lib/ledger";
import type { Tool } from "@/lib/types";

/**
 * "Verified by vendor · <date>" badge for a tool profile. Renders nothing unless the
 * tool has a `verified` record. The explanation opens on hover, focus or tap, and the
 * badge links to /verified, which explains the mark in full.
 */
export function VerifiedBadge({ tool }: { tool: Tool }) {
  if (!isVerified(tool) || !tool.verified) return null;
  const explanation = verifiedExplanation(tool);
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Link
          href="/verified"
          className="ix-tag ix-tag--verified"
          aria-label={`Verified by vendor on ${formatVerifiedDate(tool.verified.date)}. ${explanation}`}
          data-testid="badge-verified"
        >
          <Check size={12} strokeWidth={2.5} aria-hidden="true" />
          Verified by vendor · <time dateTime={tool.verified.date}>{formatVerifiedDate(tool.verified.date)}</time>
        </Link>
      </TooltipTrigger>
      <TooltipContent side="bottom" align="start" className="max-w-xs text-left leading-snug">
        {explanation} <span className="underline">What Verified means</span>
      </TooltipContent>
    </Tooltip>
  );
}

/** Small check beside a tool name in list rows, for tools whose vendor confirmed the profile. */
export function VerifiedCheck({ tool }: { tool: Tool }) {
  if (!isVerified(tool) || !tool.verified) return null;
  const label = `Verified by vendor on ${formatVerifiedDate(tool.verified.date)}`;
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span className="ix-verified-check" role="img" aria-label={label} tabIndex={0} data-testid={`icon-verified-${tool.slug}`}>
          <Check size={11} strokeWidth={3} aria-hidden="true" />
        </span>
      </TooltipTrigger>
      <TooltipContent side="top">{label}</TooltipContent>
    </Tooltip>
  );
}
