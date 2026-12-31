import { Link } from "wouter";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { isPublisher } from "@/lib/ledger";
import type { Tool } from "@/lib/types";

export const PUBLISHER_NOTE = "HYPD publishes The AI Marketing Index";

/**
 * Small neutral "Publisher · HYPD" tag on tools made by HYPD, which publishes the Index.
 * Shown when the tool has `publisher: true`. Links to /about, where the Index says who publishes it.
 */
export function PublisherBadge({ tool }: { tool: Tool }) {
  if (!isPublisher(tool)) return null;
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Link
          href="/about"
          className="ix-tag ix-tag--publisher"
          title={PUBLISHER_NOTE}
          aria-label={`Publisher: ${PUBLISHER_NOTE}`}
          onClick={(e) => e.stopPropagation()}
          data-testid={`badge-publisher-${tool.slug}`}
        >
          Publisher · HYPD
        </Link>
      </TooltipTrigger>
      <TooltipContent side="bottom" align="start" className="max-w-xs text-left leading-snug">
        {PUBLISHER_NOTE}
      </TooltipContent>
    </Tooltip>
  );
}
