## What RevenueCat MCP Server is

RevenueCat is a service that app makers use to sell subscriptions and in-app purchases on iPhone, Android and the web. It keeps track of who has paid, unlocks what they bought, and reports on revenue.

The RevenueCat MCP Server connects an AI assistant such as Claude, ChatGPT or Cursor to your RevenueCat account. MCP (Model Context Protocol) is a standard way for AI apps to use outside data and tools. You can ask "what is my trial conversion rate?" in a chat, or tell the assistant to set up a product, start a price test or publish a paywall (the screen that asks people to pay).

It is official: RevenueCat built it, hosts it and documents it.

*This profile is based on RevenueCat's documentation, website, pricing page and launch blog post, plus its LinkedIn and GitHub pages, checked on 20 December 2026. We have not tested it ourselves.*

## At a glance

| | RevenueCat MCP Server |
| --- | --- |
| **Who runs it** | RevenueCat, founded in 2017 |
| **Server address** | https://mcp.revenuecat.ai/mcp |
| **Sign-in** | OAuth (log in and approve) or a RevenueCat API v2 secret key |
| **Can it make changes?** | Yes, unless you give it read-only access |
| **Revenue reports** | Yes, for apps tracked in RevenueCat |
| **Price** | No separate fee published. RevenueCat is free below $2,500 a month in tracked revenue, then 1% |
| **Launched** | September 2025, as a public beta |

## Can you use it for revenue reporting?

Yes, if your app's sales already go through RevenueCat. It won't report on sales RevenueCat doesn't track.

The assistant can read:

- Total revenue for any date range, across all the apps in a project
- A summary of key figures for the last 28 days
- Experiment results for each version tested
- How your app compares with others on trial conversion, churn and refunds

**Pick the revenue definition.** RevenueCat's Revenue chart has four: revenue after refunds, revenue after estimated taxes, proceeds after estimated taxes and store fees, and gross revenue before refunds. Name the one you want in your question.

**Totals may not match Apple or Google.** RevenueCat says its figures can differ from the stores.

**Don't use it for tax.** RevenueCat tells customers to use the payment processor's own data for tax reporting.

## What it can read and what it can change

RevenueCat's docs list more than 150 tools, split almost evenly between reading and writing.

| Area | It can read | It can change |
| --- | --- | --- |
| **Products and prices** | Products, prices and their status in the app stores | Create products, plan and apply store changes, submit App Store products for review |
| **Offers and paywalls** | Offerings (the set of plans shown to a user), paywalls, screenshots | Build, edit, publish and unpublish |
| **Experiments** | Set-up and results | Create, start, pause and stop |
| **Customers** | Purchases, subscriptions and event history for one person | Grant free access, or change which offer a person sees |
| **Webhooks** (automatic data feeds) | Where data is sent | Create, edit or delete them |

We found no refund tool in the list. Older guides say the server can't change anything in the app stores. The current docs say it can now change prices and availability there.

## How to connect it

- **Claude on the web or desktop:** go to Settings, then Connectors, choose "Add custom connector" and paste the server address. On Team and Enterprise plans, an owner adds it first.
- **ChatGPT:** add the RevenueCat plugin from ChatGPT's plugin directory, then start a new chat.
- **Claude Code, Codex, Cursor and similar coding tools:** RevenueCat recommends its AI Toolkit, a plugin that sets up the server and adds step-by-step instructions for common jobs.
- **Other apps:** use an API v2 secret key. RevenueCat says every MCP app supports this.

OAuth only works with AI apps that RevenueCat has registered. If yours is refused as an "unknown client", use a key or ask RevenueCat support to add it.

## How to keep it read-only

For reporting, read-only access is enough. There are two ways to get it:

- With an API key, create a separate read-only v2 key just for the assistant.
- With OAuth, choose the permissions and projects on the approval screen.

The server hides any tool your permissions don't cover, so a read-only connection doesn't show the editing tools.

## Risks of giving it write access

- **Some changes reach customers at once.** Publishing a paywall makes it live "for production users immediately", according to the docs.
- **Some steps can't be undone.** Stopping an experiment is permanent. So is deleting a webhook.
- **It can see personal data.** The assistant can look up customers by email and read their purchases. That data then passes to your AI provider.
- **OAuth acts as you.** It can cover every project you approve. An API key is limited to one project.

## What does it cost?

RevenueCat's pricing page lists no extra charge for the MCP server. You pay for RevenueCat itself:

- **Pro:** nothing until RevenueCat tracks $2,500 of your revenue in a month. At that point it charges 1%, so $25 on $2,500. Revenue is counted before Apple or Google takes its cut.
- **Enterprise:** custom price.

Your Claude, ChatGPT or other AI plan is a separate cost.

## RevenueCat MCP or Rico?

Rico is RevenueCat's own assistant, inside its dashboard and in Slack. Choose the MCP server if you want RevenueCat data in the AI app you already use.

Unofficial servers called "revenuecat-mcp" are also on GitHub. Check for the address above before you enter a key.

## Who it suits

It suits app teams already on RevenueCat, above all those with a developer.

It doesn't suit you if you sell outside apps, if your app doesn't use RevenueCat, or if your main question is which ads bring in users.

## Alternatives

| Tool | Consider it if |
| --- | --- |
| [AppsFlyer Agentic AI Suite](/tools/appsflyer-agentic-ai) | You need to know which ads and channels bring in app users |
| [Fload](/tools/fload) | You want agents for App Store listings, Apple Search Ads and reviews |
| [PostHog AI (formerly Max)](/tools/posthog-max) | You want to ask about what people do inside your app or website |

## Sources

[MCP server docs](https://www.revenuecat.com/docs/tools/mcp), [setup](https://www.revenuecat.com/docs/tools/mcp/setup), [tools reference](https://www.revenuecat.com/docs/tools/mcp/tools-reference), [best practices](https://www.revenuecat.com/docs/tools/mcp/best-practices-and-troubleshooting), [OAuth](https://www.revenuecat.com/docs/projects/oauth-overview), [AI Toolkit](https://www.revenuecat.com/feature/ai-toolkit), [Charts](https://www.revenuecat.com/docs/dashboard-and-metrics/charts), [Revenue chart](https://www.revenuecat.com/docs/dashboard-and-metrics/charts/revenue-chart), [Rico](https://www.revenuecat.com/docs/tools/rico), [pricing](https://www.revenuecat.com/pricing), [launch post](https://www.revenuecat.com/blog/company/introducing-revenuecat-mcp), [RevenueCat on LinkedIn](https://www.linkedin.com/company/revenuecat)
