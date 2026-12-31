## Verdict

HYPD connects advertising, analytics and search accounts to AI assistants such as Claude and ChatGPT over MCP (Model Context Protocol), so you can query live account data in plain English and optionally draft changes for human approval. In our hands-on read-only test on 31 December 2026, core Google account reads (Google Ads reports, custom GAQL, GA4, Search Console and Tag Manager) were fast and reliable, returning in 1.1 to 6.0 seconds, and the built-in Marketing Intelligence tools pulled live keyword, SERP, AI Overview and Meta Ads Library data without extra API keys.

The trade-offs showed up in the MCP server's size and rough edges. HYPD exposed 300 tools in our primary connection, which is heavy for AI clients that load every tool schema into context up front. There is no single cross-platform reporting tool, Google Ads reports return raw `cost_micros` that the AI must convert itself, external research calls ran slowly (19.9 seconds for a SERP with AI Overview, 40.5 seconds for a single-page audit), and credit usage was not shown in tool responses.

*Disclosure: HYPD Advertising Intelligence GmbH publishes The AI Marketing Index. This review was written by The AI Marketing Index team based on hands-on read-only testing and HYPD's public documentation, both checked on 31 December 2026.*

## How we tested

We tested HYPD on 31 December 2026 through HYPD's hosted MCP server on HYPD's own connected workspace, using strictly read-only calls and making no changes to any ad account. No private account names, spend figures or campaign results appear in this review.

- **Connected platforms tested live:** Google Ads (preset campaign and search-term reports, custom GAQL queries and the applied change-history log), Google Analytics 4 (campaign and channel reports), Google Search Console (search analytics queries) and Google Tag Manager (container listing).
- **External research and built-in guides tested:** Keyword ideas, live Google SERP with AI Overview, Meta Ads Library search, instant landing page audit and HYPD's built-in methodology skills.
- **Not tested:** Write, approval and undo flows (excluded because this was a read-only test), live account reads on Meta Ads, Microsoft Ads, LinkedIn Ads, TikTok Ads, Amazon Ads and Merchant Center (no accounts were connected on those platforms in the test workspace), and HYPD's own web chat interface.

## At a glance

| | HYPD |
| --- | --- |
| Official website | [hypd.ai](https://www.hypd.ai/) |
| Pricing | Free plan (1 account, daily limited). Paid from [$19.99/month](https://www.hypd.ai/pricing) ($15.59/month billed yearly), checked 31 December 2026 |
| Free trial | 14 days, full access, no credit card required ([pricing page](https://www.hypd.ai/pricing)) |
| Works in | Claude, ChatGPT, Gemini, Grok, Kimi, Manus, Claude Code and other MCP clients |
| Platforms on pricing page | Google Ads, Merchant Center, GA4, Meta Ads, LinkedIn Ads, Microsoft Ads, Search Console, TikTok Ads, Tag Manager, Amazon Ads, Google Business Profile (11 platforms) |
| Write access | Off by default. Paid plans and trial can enable per-account Read & write with mandatory human approval ([help center](https://feedback.hypd.ai/en/help/articles/6237719-is-hypd-read-only-can-it-make-changes-to-my)) |
| Hosting and compliance | GDPR compliant, EU hosted ([pricing page](https://www.hypd.ai/pricing)) |
| Company | HYPD Advertising Intelligence GmbH, Germany. Founded 2025 |
| Last tested | 31 December 2026 (read-only via MCP) |

## What worked well in our test

HYPD's strongest point is how cleanly it handles day-to-day read queries across connected Google accounts while keeping guardrails in place.

- **Fast Google Ads, GA4, Search Console and Tag Manager reads.** In our 31 December 2026 test, Google Ads campaign and search-term reports returned in 2.1 to 3.0 seconds with clear `rowCount` and `truncated` flags, and a custom GAQL query ran in 3.7 seconds. GA4 reports returned in 2.6 to 5.9 seconds, Search Console query analytics in 6.0 seconds, and Tag Manager container listing in 5.2 seconds.
- **Cleaner wrappers on GA4 and Search Console.** HYPD's GA4 report tool accepts plain string arrays for dimensions and metrics rather than nested GA4 API objects, which reduces malformed-query errors from the AI. Search Console queries default to finalized data (28 days ending 3 days prior) and include a note about anonymized queries so the assistant does not overstate totals.
- **Readable audit trail for changes.** Calling `google_ads_list_changes` returned in 1.1 seconds with each applied draft's ID, timestamp, action type, operation count, reasoning and a direct link to HYPD's web change-history view.
- **Built-in Marketing Intelligence without extra subscriptions.** Keyword ideas returned 100 rows with volume, 12-month trend, CPC and competition in 4.3 seconds. Meta Ads Library search returned active advertiser rows with pagination in 7.3 seconds, and the SERP tool returned organic results alongside Google's AI Overview, People Also Ask and related searches.
- **22 built-in methodology skills.** HYPD bundles 22 reference guides inside the MCP server (covering topics such as budget utilization checks, conversion-action severity, Meta guardrails, Merchant Center feed audits and landing page audits). Rather than leaving the AI to improvise an audit, the assistant can load a structured checklist first.
- **Helpful prompts on unconnected platforms.** Querying Meta Ads or Amazon Ads without a connected account returned a clear `planNotice` with a direct link to connect that platform in HYPD.

## Weaknesses and limits

Testing the live MCP server surfaced several practical limits alongside the caveats in HYPD's own documentation.

- **Large MCP tool surface (300 tools).** Our primary HYPD MCP connection exposed 300 tools (293 on a second connection). In AI clients that load every tool definition into the prompt at the start of a chat, 300 tools take up substantial context before you ask a question and can make tool selection noisier.
- **No unified cross-platform reporting tool.** Each platform has its own tools and output schema. Comparing spend or conversions across Google Ads, GA4 and Search Console requires separate calls, and the AI assistant has to reconcile date ranges, currencies and attribution windows on its own.
- **Raw Google Ads units.** Google Ads reports return dotted GAQL field names and raw `cost_micros` (millionths of a currency unit). That is accurate to the Google Ads API, but it puts the burden on the AI assistant to divide by 1,000,000 without arithmetic slips.
- **Slow external research and skill loads.** While core account reads were quick, a live Google SERP query with AI Overview took 19.9 seconds, and an instant landing page audit of a single URL took 40.5 seconds. Loading a single static methodology skill (`budget_utilization_check`, 1,718 characters) took 7.9 seconds.
- **No credit visibility in tool responses.** Paid plans cap Marketing Intelligence by daily and monthly credits, but none of the research tools we tested reported how many credits a call used or how many remained.
- **Minor MCP rough edges.** Two tools listed in the schema (`hypd_workspace_get_overview` and `prompt_templates_list`) returned "not found" errors when invoked. `hypd_list_marketing_tools` returned only `{"tool_count": 1}` in a plain text client because it relies on interactive MCP Apps UI. The OpenAI Ads account-list tool returned an empty list with no connect link or explanation.
- **Documentation inconsistencies and platform caps.** Some product pages say ad data is fetched live and not stored, while HYPD's [privacy policy](https://www.hypd.ai/privacy) says that applies to Google Ads only and other platforms' data can be kept for up to 12 months. The help center says HYPD can read Meta lead-form leads, while the [terms](https://www.hypd.ai/terms) and privacy policy say it never collects them. On Google Ads, HYPD's [help center](https://docs.hypd.ai/resources/google-ads-api-limitations) notes it cannot show Auction Insights or split Performance Max results by channel. On Meta, the OAuth login grants broad permissions, so users who want hard read-only enforcement should connect a view-only Facebook user ([Meta setup docs](https://docs.hypd.ai/connectors/meta)).
- **Data also reaches your AI assistant.** HYPD hosts and processes data in the EU and does not train models on it, but any query result returned to Claude, ChatGPT or another assistant is handled under your agreement with that AI provider.

## What it connects to

HYPD's [pricing page](https://www.hypd.ai/pricing) (checked 31 December 2026) lists 11 platforms across every plan. In the live MCP server we also observed tool namespaces for Shopify and OpenAI Ads, though neither is listed in the pricing table yet.

| Platform | Read | Change (when enabled) | Tested live on 31 Dec 2026 |
| --- | --- | --- | --- |
| Google Ads | Yes | Yes | Yes (read-only) |
| Google Analytics 4 | Yes | No | Yes (read-only) |
| Google Search Console | Yes | No | Yes (read-only) |
| Google Tag Manager | Yes | Yes | Yes (read-only) |
| Meta Ads, Microsoft Ads, TikTok Ads | Yes | Yes | No connected account |
| Google Business Profile | Yes | Yes | No connected account |
| LinkedIn Ads, Merchant Center, Amazon Ads | Yes | No (read-only in help center) | No connected account |

Read and write scope follows HYPD's [help center](https://feedback.hypd.ai/en/help/articles/6237719-is-hypd-read-only-can-it-make-changes-to-my). HYPD's [LinkedIn Ads page](https://www.hypd.ai/linkedin-ads-mcp) still mentions changing budgets, bids and status, which conflicts with the help center. For standalone local ChatGPT ads reading, HYPD also publishes [HYPD OpenAI Ads MCP](/tools/hypd-openai-ads-mcp).

## How changes work

Every connected account starts as read-only. On a paid plan or the 14-day free trial, the account owner can turn on **Read & write** per account. When you ask for a change, the assistant prepares a draft showing the exact diff, and nothing is applied until a signed-in user approves it. Applied changes are written to an append-only log with the approver's identity.

To revert a change, you ask in chat and approve a new draft that restores the prior values. HYPD's documentation notes several irreversible actions: removed Google Ads items, archived Meta campaigns, ad sets or ads, deleted Meta audiences, new Meta lead forms or catalogs, and Tag Manager publishes (which require republishing a prior version). Switching a bid strategy also restarts platform learning periods on Google Ads and Meta.

## Pricing

Every plan includes all 11 listed platforms and EU hosting. Plans differ by connected account count, team seats and Marketing Intelligence credits. All prices below were checked on [hypd.ai/pricing](https://www.hypd.ai/pricing) on 31 December 2026 and exclude tax.

| Plan | Monthly | Yearly (per month) | Accounts | Extra team members | Marketing Intelligence credits |
| --- | --- | --- | --- | --- | --- |
| Free Forever | $0 | $0 | 1 | 0 | None (daily usage limits) |
| Starter | $19.99 | $15.59 ($187.08/yr) | Up to 3 | 0 | 200/day, 500/month |
| Plus | $59.99 | $46.79 ($561.48/yr) | Up to 10 | +1 | 400/day, 1,500/month |
| Pro | $119.99 | $93.59 ($1,123.08/yr) | Up to 50 | +3 | 1,000/day, 3,000/month |
| Agency | $279.99 | $218.39 ($2,620.68/yr) | Up to 250 | +9 | 3,000/day, 10,000/month |

- **Free trial:** 14 days with full access and no credit card required.
- **Usage:** Paid plans list unlimited account queries; only Marketing Intelligence tools consume credits.
- **Separate AI cost:** You pay separately for Claude, ChatGPT or whichever AI assistant you connect.
- **B2B only:** HYPD's [terms](https://www.hypd.ai/terms) restrict subscriptions to businesses and self-employed users.

## Who it is for

**Good fit** if you manage paid search, social or analytics across several accounts, already work in Claude or ChatGPT, and want fast ad-hoc queries plus built-in keyword, SERP and landing-page checks without exporting CSVs or building dashboards.

**Poor fit** if you need finished client dashboards or scheduled warehouse pipelines, if you want autonomous software that adjusts bids without human approval, if you only need basic Google Ads Q&A inside Google's own interface, or if your AI client struggles with large MCP tool lists.

## HYPD alternatives

| Tool | Choose it when |
| --- | --- |
| [Supermetrics](/tools/supermetrics) | You need 150+ data sources feeding Looker Studio, Google Sheets, Excel or data warehouses alongside AI chat |
| [Google Ads Advisor (Ask Advisor)](/tools/google-ads-advisor) | You only run Google Ads and want an assistant built directly into Google Ads with nothing external to connect |
| [GoMarble](/tools/gomarble) | You want scheduled monitoring agents and automated reports, starting at [$139/month](https://www.gomarble.ai/pricing) for 5 ad accounts |

## Frequently asked questions

### Can HYPD change my live ad campaigns without asking?

No. Every account connects as read-only by default, and even after you turn on Read & write on a paid plan, HYPD creates a change draft that a signed-in user must approve before anything is applied to an ad account.

### Does HYPD combine Google Ads and Meta Ads into one report automatically?

No. In our 31 December 2026 MCP test, HYPD exposed separate tools and schemas for each platform rather than a single unified cross-platform reporting tool. Your AI assistant has to query each platform separately and combine the numbers itself.

### What uses credits on HYPD's paid plans?

Account queries across your connected ad and analytics platforms do not use credits on paid plans. Credits apply only to Marketing Intelligence research tools such as Keyword Planner, SERP lookups, competitor domain checks, Ad Library searches and landing page audits.

### Why did this review only test Google platforms live?

The workspace connected during our 31 December 2026 test had live accounts on Google Ads, Google Analytics 4, Google Search Console and Google Tag Manager, and zero connected accounts on Meta Ads, Microsoft Ads, LinkedIn Ads, TikTok Ads, Amazon Ads and Merchant Center. We only report hands-on results for platforms we actually queried.
