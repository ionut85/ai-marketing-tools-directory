## What PostHog AI is

PostHog Max is now called PostHog AI. PostHog dropped the Max name and its hedgehog assistant in November 2025, and the old posthog.com/max address now leads to the PostHog AI page.

PostHog itself is a set of tools for people who build websites and apps. It records what users do, then offers product and web analytics, session replay (recordings of visits), feature flags (switches that turn features on for some users), experiments, surveys and error tracking. PostHog AI is the assistant built into it. You ask a question in plain English and it queries your data, builds the chart or writes the SQL, the language used to query databases.

*This profile is based on PostHog's website, documentation, public handbook and blog, checked on 20 December 2026. We have not tested it ourselves.*

| | PostHog AI |
| --- | --- |
| **Old name** | Max, or Max AI |
| **What it is** | AI assistant inside PostHog |
| **Made for** | Product and engineering teams that use PostHog |
| **Free allowance** | 500 credits a month per organization, worth $5 |
| **Price after that** | $1 per 100 credits |
| **Where it runs** | PostHog Cloud (US and EU), not self-hosted |
| **Can it make changes?** | Yes |
| **Company** | PostHog, founded in January 2020 |

## What PostHog AI does today

- Answers questions about your data with charts, tables or SQL.
- Finds session recordings that match a description.
- Creates dashboards, surveys, alerts, feature flags, experiments and notebooks.
- Explains how to use PostHog, based on its documentation.
- Starts coding tasks that open a pull request (a proposed code change) in a connected repository.

You can use it in the PostHog web app and in Slack, where it is an open beta. A deeper research mode is in closed beta. PostHog's handbook also labels PostHog AI itself as beta, although the product page does not.

### What data it can see

It can read events, people, sessions, groups, saved charts and dashboards, and the structure of any data warehouse tables you connect. Answers can be as detailed as a list of users with all their properties. It follows the access rights of the person asking.

### Can it change things in a project?

Yes. It can create and edit items. PostHog says it pauses and shows an approval card when a step could have real consequences.

## How to get access

You need a PostHog Cloud account. An organization admin controls the AI setting under Settings, Organization, General.

PostHog's pages disagree on the default. The product page says an admin must approve AI once before use. The documentation says consent is already on for new organizations. Check your own setting.

## PostHog AI pricing

There is no fixed subscription. Every organization gets 500 free credits a month. After that each credit costs $0.01. PostHog says it charges the AI provider's cost plus 20%.

- Questions about how to use PostHog are free.
- Coding tasks also pay for computing time.
- A default limit of $150 a month applies, and you can change it. AI pauses when you reach it.

One point to check: the pricing page says AI features in beta are free, but the Slack app is in beta and uses credits.

The rest of PostHog is billed separately by usage. Product analytics includes 1 million free events a month, then starts from $0.00005 per event. PostHog does not charge per seat.

## PostHog AI or the PostHog MCP server?

Both reach the same data. MCP is a standard that lets AI apps use other software.

| | PostHog AI | PostHog MCP server |
| --- | --- | --- |
| **Where you work** | Inside PostHog or Slack | Your own AI app, such as Claude, Cursor or VS Code |
| **AI model** | Supplied by PostHog | Supplied by your AI app |
| **Cost** | Credits | Free to connect. Some tools use AI and may be billed as credits |
| **Can change data** | Yes | Yes, with an optional read-only mode |

## Limits and risks

| | |
| --- | --- |
| **Outside AI providers** | Data goes to Anthropic, OpenAI and Alphabet. PostHog says they cannot train on it, but it cannot yet promise zero data retention |
| **EU customers** | EU Cloud is supported, but some AI suppliers process data outside the EU |
| **PostHog's own training** | PostHog trains its own models on anonymized data. This is on by default for new US organizations and off by default in the EU |
| **Health data** | Signing a BAA, the US contract for health data, turns PostHog AI off |
| **Unclear limits** | One documentation page says it cannot reach your source code. Others describe coding tasks on connected repositories |

## Who it suits

It suits teams that already send data to PostHog and want answers without writing SQL. PostHog says it focuses on technical users, though marketers can use it for funnels, sign-ups and website behaviour.

It is a poor fit if you do not use PostHog, if you host PostHog yourself, or if you mainly need ad campaign reporting.

## Alternatives

| Tool | Consider it if |
| --- | --- |
| [Google Analytics Advisor (now Ask Advisor)](/tools/google-analytics-advisor) | Your website data is in Google Analytics and you want an assistant there |
| [Wren AI](/tools/wren-ai) | Your data is in a warehouse and you want an open-source option |
| [Julius AI](/tools/julius-ai) | You want an AI data analyst not tied to one analytics product |

## Sources

[PostHog AI](https://posthog.com/ai), [why Max was retired](https://posthog.com/blog/why-we-killed-our-ai-product-assistant), [PostHog AI documentation](https://posthog.com/docs/posthog-ai), [AI pricing](https://posthog.com/docs/posthog-ai/pricing), [AI FAQ](https://posthog.com/docs/posthog-ai/faq), [AI access settings](https://posthog.com/docs/posthog-ai/allow-access), [tools and limits](https://posthog.com/docs/posthog-ai/tools), [Slack pricing](https://posthog.com/docs/slack/pricing), [MCP server](https://posthog.com/docs/model-context-protocol), [MCP FAQ](https://posthog.com/docs/model-context-protocol/faq), [PostHog pricing](https://posthog.com/pricing), [company history](https://posthog.com/handbook/story), [AI products handbook](https://posthog.com/handbook/engineering/ai/products)
