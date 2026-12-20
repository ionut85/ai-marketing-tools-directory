## What Criteo MCP is

Criteo MCP is a set of servers that connect AI apps such as Claude and ChatGPT to data in Criteo, an advertising company that works with online shops and brands. MCP (Model Context Protocol) is a standard way for AI apps to reach outside data and tools.

The main server covers Criteo's retail media business, meaning ads shown on retailers' own websites. It is read-only: it can report on campaigns but cannot create or change them. Criteo's help centre says it is in closed beta, so you need Criteo to approve your access.

*This profile is based on Criteo's developer docs, help centre, website, engineering blog and press release, plus a transcript of its November 2026 earnings call, checked on 20 December 2026. We have not tested it ourselves.*

## At a glance

| | Criteo MCP |
|---|---|
| Best for | Brands and agencies already running retail media through Criteo |
| Number of servers | Several, split by product |
| Can it change campaigns? | No, according to the docs for the retail media server |
| Status | Closed beta, according to the retail media help centre |
| How to get access | Through your Criteo representative |
| Price | Not published |
| AI apps Criteo has checked | ChatGPT and Claude |

## Is there one Criteo MCP server or several?

There are several, and they do different jobs.

| Server | What it does | Can it write? |
|---|---|---|
| Retail Media | Campaign reports, keyword and category ideas, minimum bids, product catalogue, share of voice | No |
| Commerce Grid Audience Briefs | Searches audiences and builds planning briefs | Yes, briefs and share links only |
| Knowledge Agent | Answers questions from Criteo's help centres and developer docs | No, it only answers questions |
| Agentic Commerce Recommendation Service | Gives AI shopping assistants product suggestions | Aimed at AI platforms and retailers, not ad managers |

Share of voice means how much of the ad space or search results your brand holds. Commerce Grid is Criteo's platform for publishers that sell ad space.

**Criteo's retargeting and other performance ads are not covered yet.** The docs say: "MCP integration for Performance Media is not available at this time."

## What you can ask it

With the retail media server connected, you can ask an AI app to:

- Compare campaigns and line items over a period
- Find keywords or categories for a product
- Check minimum bids before you plan a budget
- Show how visible your brand is on a retailer's site

You then make any changes yourself in Criteo.

## How to get access

You need a Criteo account, approval for your organisation, and API credentials that Criteo provides. Start with your Criteo contact. There is no open sign-up for the retail media server.

There are two ways to connect. Criteo prefers a normal sign-in (OAuth) using a client ID and secret from your representative. The other way puts a key inside the server's web address. Criteo warns about that one: "Anyone holding the URL holds the access!" Treat the address like a password.

In ChatGPT, an admin must switch on developer mode, and the connection works on the web version only.

## How much does Criteo MCP cost?

Criteo does not publish a price. None of the pages we read says the server is free or that it costs extra. Your ad spend with Criteo and your Claude or ChatGPT plan are separate costs. Ask your representative to confirm any fee in writing.

## Limits and risks

| Risk | What to know |
|---|---|
| **Marketing goes further than the docs** | Criteo's AI page says agents can "build creatives, launch campaigns, and more" through MCP. The retail media docs say the server does not create or modify campaigns, bids or budgets. |
| **The wider rollout is still a test** | On its November 2026 earnings call, Criteo said early tests for performance media include selected campaign operations. It said retail media activation is "coming soon". |
| **You carry the responsibility** | The docs say anything done through the connection counts as your action, and Criteo gives no warranty on AI answers. |
| **Data leaves Criteo** | Your AI provider receives the data you ask for. Criteo advises a business or enterprise AI plan, because personal plans may use chats for training. It says no tool returns data on individual shoppers. |
| **The AI can guess** | Criteo's engineers found that models may pick their own definition of a metric without saying so. State the metric and dates you want. |

## Is it on GitHub?

We found no public code for Criteo's ads servers. Criteo does have a GitHub project called [openapi-to-mcp](https://github.com/criteo/openapi-to-mcp), which turns any API description into an MCP server. It is a general developer tool and gives no access to Criteo campaigns.

Other companies also offer Criteo connectors under similar names. Check that the address ends in criteo.com if you want the official one.

## Who it suits

**A good fit** for retail media teams that already have a Criteo contact and want faster reports and planning.

**A poor fit** if you want AI to launch or edit Criteo campaigns today, if you only run Criteo retargeting, or if you need something you can set up alone this afternoon.

## Alternatives

| Tool | Consider it if |
|---|---|
| [Supermetrics](/tools/supermetrics) | You want Criteo data next to other ad channels in an AI chat. Its site lists Criteo and Criteo Retail Media as data sources |
| [Amazon Ads Agent](/tools/amazon-ads-agent) | Your retail ads run on Amazon |
| [Google Ads MCP Server](/tools/google-ads-mcp-server) | You want to question Google Ads data from an AI app |

## Sources

[Get started with MCP](https://developers.criteo.com/mcp/docs/criteos-model-context-protocol-mcp), [retail media tools](https://developers.criteo.com/mcp/docs/retail-media/tool-reference), [audience briefs](https://developers.criteo.com/mcp/docs/commerce-grid/audience-briefs), [Knowledge Agent](https://developers.criteo.com/mcp/docs/knowledge-agent-mcp), [access](https://developers.criteo.com/mcp/docs/access-flows), [help centre](https://help.retailmedia.criteo.com/kb/guide/en/what-is-mcp-and-why-does-it-matter-Motu56maqE/Steps/5922517), [Criteo AI page](https://www.criteo.com/technology/ai-engine/), [recommendation service](https://criteo.investorroom.com/2026-02-05-Criteo-Introduces-Agentic-Commerce-Recommendation-Service-to-Power-AI-Shopping-Assistants), [engineering blog](https://tech.criteo.com/blog/agents-apis-and-advertising-lessons-from-engineering-our-mcp-server/), [earnings call transcript](https://www.webull.com/news/15865879015169024)
