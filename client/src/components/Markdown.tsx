import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

interface MarkdownProps {
  content: string;
  className?: string;
  /** Anchor ids for the H2s, in order (blog table of contents). */
  headingIds?: string[];
}

/**
 * Renders long-form markdown (category / subcategory body copy) with the same
 * prose typography used elsewhere in the app. Links open in a new tab.
 */
export function Markdown({ content, className, headingIds }: MarkdownProps) {
  let h2Index = 0;
  return (
    <div
      className={`prose max-w-none ${className ?? ""}`}
      data-testid="markdown-content"
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          // Only override H2 when ids are requested: an undefined component makes React throw.
          ...(headingIds
            ? { h2: ({ children, node: _node, ...props }: any) => <h2 id={headingIds[h2Index++]} {...props}>{children}</h2> }
            : {}),

          // Wide tables scroll inside the column instead of widening the page on phones.
          table: ({ children, ...props }) => (
            <div className="overflow-x-auto">
              <table {...props}>{children}</table>
            </div>
          ),
          a: ({ href, children, ...props }) => {
            // HYPD signup links are calls to action: render them as the brand button.
            if (href?.startsWith("https://app.hypd.ai/")) {
              return (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener"
                  className={`${buttonVariants()} not-prose mr-4 no-underline`}
                  {...props}
                >
                  {children}
                  <ArrowRight />
                </a>
              );
            }
            const isInternal = href?.startsWith("/");
            return (
              <a
                href={href}
                {...(isInternal
                  ? {}
                  : { target: "_blank", rel: "noopener" })}
                {...props}
              >
                {children}
              </a>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
