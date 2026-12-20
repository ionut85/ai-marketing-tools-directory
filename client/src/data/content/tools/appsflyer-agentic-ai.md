## What the AppsFlyer Agentic AI Suite is

The AppsFlyer Agentic AI Suite is a set of AI tools built into AppsFlyer, a service that tracks which ads lead people to install and use an app. It has three parts: a chat assistant, a set of ready-made agents, and an MCP server. MCP (Model Context Protocol) is a standard way to connect AI apps such as Claude or ChatGPT to outside data.

The suite mainly reads your AppsFlyer data, explains it and suggests what to do. It does not run ad campaigns on its own.

*This profile is based on AppsFlyer's product pages, help centre, pricing page, product news and press releases, checked on 20 December 2026. We have not tested it ourselves.*

## At a glance

| | AppsFlyer Agentic AI Suite |
|---|---|
| Best for | App teams that already measure paid installs with AppsFlyer |
| Main parts | AI Assistant, Agent Hub, MCP |
| Price | No separate price published. AppsFlyer's Growth plan costs $0.07 per conversion after a free allowance |
| Free option | 12,000 free conversions in the first year |
| Status | Mixed. Help pages mark Agent Hub and MCP as beta |
| Launched | MCP in July 2025, full suite in November 2025 |

## What each part does

**AI Assistant** is a chat box inside AppsFlyer. It answers questions about your data and the product, and runs on OpenAI's models. Questions are limited to 500 characters.

**Agent Hub** holds agents that run on a schedule and send results to Slack or email. You can also describe a task and build your own.

**MCP** lets you ask about AppsFlyer data from Claude, ChatGPT, Cursor, VS Code, n8n and other tools. Most of its tools only read data. The help page names one exception: it can create OneLink links (AppsFlyer's deep links), after you confirm.

### Which agents need a paid add-on?

| Agent | What it needs |
|---|---|
| Performance snapshots, deep research, performance anomalies, configuration status, app release impact, plan consumption | No premium subscription |
| Creative opportunities | Creative optimization |
| Fraud protection insights | Protect360 |
| Channel incrementality (did the ads cause extra installs?) | Incrementality for UA |
| Audience health | Audiences |
| Apple Ads Share of Voice | ROI360, and a place in the closed beta |

There is also a Web Health Check agent. Its help page states no requirement.

## How much does the AppsFlyer Agentic AI Suite cost?

AppsFlyer does not publish a separate price for the suite, and its pricing page does not name it. Product news from May 2026 says the agents and MCP are "available to all clients". In practice, you pay for AppsFlyer itself, plus any add-ons an agent needs.

| Plan | Published price | Worth knowing |
|---|---|---|
| Zero | Free | Not for apps with paid ads. Does not measure attribution |
| Growth | $0.07 per conversion | Starts after the free welcome package |
| Enterprise | Custom | Contact sales |

The welcome package covers 12,000 conversions or one year, whichever ends first. Organic installs do not count as conversions, but re-engagements and re-attributions do. At the list price, 10,000 paid conversions a month would cost $700.

Add-on prices are not published. The help centre also says agent availability "varies based on your AppsFlyer subscription", so get your own list in writing before you upgrade.

## Is the AppsFlyer Agentic AI Suite worth it for a growing app?

**Yes, as an extra, if you already pay AppsFlyer to measure ads.** Six agents need no premium add-on, and MCP is switched on by default. Trying them costs little more than setup time.

**Probably not as the only reason to choose AppsFlyer.** Several of the more specialised agents need paid add-ons. The free Zero plan does not measure attribution, so it gives the AI no ad results to study.

A sensible test is to run the performance snapshot and anomaly agents for a month. Check their findings against your own dashboards, and keep them if they save real time.

## Limits and risks

| Risk | What to know |
|---|---|
| **Less autonomous than it sounds** | The product page promises "autonomous execution". The same page says anything the AI creates or edits needs your approval first. |
| **One agent acts in an ad network** | The Apple Ads agent can apply a bid change, but only after you approve it. |
| **Beta labels conflict** | Product news lists build-your-own agents as generally available. The help centre still titles Agent Hub and MCP "[Beta]". |
| **The assistant does not predict** | Its help page rules out recommendations, anomaly detection and predictions "at this stage". |
| **Gaps in custom agents** | They cannot return cost metrics such as CPC or CPA. When data is missing they show 0, which can look like a real result. |
| **Data leaves AppsFlyer** | With MCP, your AI provider handles the data. AppsFlyer says it is not responsible for how that tool stores or uses it. |

## Who it suits

**A good fit** for teams that run paid install campaigns in AppsFlyer and spend hours on routine reports. It also suits analysts who want to question the data from Claude or ChatGPT.

**A poor fit** if your app grows without ads, if you want software that manages campaigns for you, or if you work for an agency. Agent Hub is for advertiser accounts only.

## Alternatives

| Tool | Consider it if |
|---|---|
| [Singular MCP](/tools/singular-mcp) | You measure with Singular and want to question that data from an AI app |
| [StationOne by Kochava](/tools/stationone-kochava) | You want a desktop AI hub that connects several models and ad platforms |
| [Branch Ivy AI](/tools/branch-ivy-ai) | You use Branch for deep links and measurement and want its own assistant |

## Sources

[Suite page](https://www.appsflyer.com/products/agentic-ai/), [Agent Hub help page](https://support.appsflyer.com/marketers/docs/beta-agent-hub-overview), [MCP help page](https://support.appsflyer.com/marketers/docs/beta-appsflyer-mcp), [AI Assistant help page](https://support.appsflyer.com/marketers/docs/ai-assistant), [pricing](https://www.appsflyer.com/pricing/), [billing help page](https://support.appsflyer.com/marketers/docs/account-management-plans-payments-and-billing), [product news](https://www.appsflyer.com/product-news/), [MCP launch](https://www.appsflyer.com/company/newsroom/pr/mcp-ai-marketing/), [suite launch](https://www.appsflyer.com/company/newsroom/pr/ai-marketing-cloud-launch/)
