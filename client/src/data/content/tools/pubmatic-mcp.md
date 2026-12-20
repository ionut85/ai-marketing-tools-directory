## What PubMatic MCP is

PubMatic MCP is the official connection between PubMatic and AI assistants such as Claude and ChatGPT. Once connected, you can ask the assistant to pull a report, find out why an ad deal isn't delivering, or create a deal.

PubMatic is an ad technology company, listed on the Nasdaq as PUBM and in business since 2006. It helps publishers (websites, apps and streaming services) sell ad space through automated auctions and deals. It also runs Activate, a platform where advertisers buy that space. MCP (Model Context Protocol) is a standard way for AI apps to use outside data and tools.

You need a PubMatic account. There is no version for people who aren't customers.

*This profile is based on PubMatic's website, its MCP guides on GitHub, its listing in Anthropic's Claude marketplace, its LinkedIn page, reprinted press releases and trade press, checked on 20 December 2026. We have not tested the tool ourselves.*

## At a glance

| | PubMatic MCP |
| --- | --- |
| **Who runs it** | PubMatic |
| **Server address** | mcp.pubmatic.com/mcp |
| **For publishers or buyers?** | Both. Your account type decides which tools you see |
| **Can it make changes?** | Yes. It can create and edit deals and campaigns |
| **Status** | Live. In the Claude marketplace since September 2026 |
| **Price** | Not published |
| **Works with** | Claude, ChatGPT on the web, and custom-built AI agents |

## Is it a specification or a working product?

It is now a working product. In September 2025 PubMatic published what it called a specification: documents describing how AI agents could talk to its system about ad deals. Older articles still describe only that.

In September 2026 a ready-made PubMatic connection was listed in Anthropic's marketplace for Claude. Anthropic labels the developer as verified, which means it has checked who they are, not that it has tested every tool. We found no announcement of "general availability". PubMatic's ChatGPT guide calls its version "Phase 1".

## What you can do with it

| If you are | You can |
| --- | --- |
| **A publisher** | Get performance reports, troubleshoot deals, create, change, pause and resume deals, set up sites and ad tags |
| **An advertiser or agency on Activate** | Create, change and track media buys, set up brand lift studies, look up audiences, locations and devices, see fees |
| **A buying platform (DSP)** | Send your technical details, run connection tests and prepare to go live |

PubMatic's guide gives example requests, such as "What are the deals with the lowest win rate?" and "Create a media buy targeting US mobile users with a $10K budget."

The Claude listing names only four tools: deal management, deal troubleshooting, publisher reporting, and sites and ad tags. That is fewer than the features it describes. Buyers should ask PubMatic which tools their account will show.

## How to get access

You need an active Publisher, Activate or Media Console account, and PubMatic must have given it access to the connection.

- **Claude:** add PubMatic from the marketplace, choose your platform, then log in with your PubMatic details. This is the simplest route.
- **ChatGPT:** turn on developer mode and create a plugin yourself, using a web address that contains your PubMatic resource ID. Your login must have API access. It works in the web version only.
- **Your own AI agent:** ask PubMatic for API credentials.

One connection covers one account. Agencies with several accounts must disconnect and log in again to switch in Claude, or make a separate plugin for each in ChatGPT.

## How it relates to AgenticOS

AgenticOS is the larger product. PubMatic launched it on 5 January 2026 as a system where AI agents plan, buy and adjust campaigns within limits that people set. PubMatic's own page for it is still titled "Early Access" and invites companies to sign up for a program. MCP is one of the ways an AI assistant can send it instructions. But you can also use the MCP connection just for a report, without handing a campaign to agents.

PubMatic said in November 2026 that more than 120 fully autonomous campaigns had run since the launch. PPC Land, a trade publication, called that a small base.

## How it relates to AdCP

[AdCP](/tools/adcp) (Ad Context Protocol) is an open standard that gives AI agents shared terms for buying and selling ads. It can run over MCP. PubMatic was one of its six founding members in October 2025.

PubMatic says AgenticOS understands requests sent through both AdCP and MCP. That doesn't mean every PubMatic MCP tool follows AdCP. Its deal guides don't mention the standard. If you need AdCP support, ask which version and which tasks are covered.

## Pricing

No price is published in the guides or the Claude listing. Neither says the connection is free. Ask PubMatic whether it costs anything on top of your normal fees. Your AI plan is separate.

## Limits and risks

- **It can change live deals.** The guide shows a single request that changes the price of two deals. PubMatic says its deal agent "will typically ask for confirmation", which isn't a promise. Keep Claude's own approval step switched on.
- **Access follows your role.** The assistant can only see and do what your login allows. Use a login with limited rights if you only want reports.
- **The setup guides disagree.** GitHub still holds older instructions that use a key or a downloaded file. One says the ChatGPT desktop app works, and the ChatGPT guide says it doesn't.
- **Results come from PubMatic.** At the AgenticOS launch it said early tests cut campaign setup time by 87%. We found no independent check.

## Who it suits

It suits publishers and Activate buyers who already use PubMatic and lose time to deal problems and reports. It doesn't suit small advertisers without a PubMatic account, or anyone looking for one connection to all their ad channels.

## Alternatives

| Tool | Consider it if |
| --- | --- |
| [Prebid Sales Agent](/tools/prebid-salesagent) | You are a publisher and want an open-source agent built on AdCP |
| [Swivel AI](/tools/swivel-ad-server) | You sell TV or streaming ads and want agents to run your ad operations |
| [Apostra (formerly Scope3)](/tools/buyer-agent-scope3) | You want agents that buy across many sellers, not only PubMatic |

## Sources

[PubMatic AgenticOS page](https://pubmatic.com/solutions/agents/), [PubMatic's MCP pages on GitHub](https://github.com/PubMatic/pubmatic-mcp-server), [Claude connector guide](https://github.com/PubMatic/pubmatic-mcp-server/blob/main/Anthropic_Claude_Connector/pubmatic-claude-connector.md), [ChatGPT guide](https://github.com/PubMatic/pubmatic-mcp-server/blob/main/ChatGPT_Extension/MCP_ChatGPT_Setup_Readme_External.md), [Claude marketplace listing](https://claude.com/marketplace/plugins/pubmatic), [AgenticOS launch](https://www.exchangewire.com/blog/2026/01/06/pubmatic-launches-agenticos-the-operating-system-for-agent-to-agent-advertising/), [AdRoll on the 2025 specification](https://www.adroll.com/about/news/adroll-and-pubmatic-partnership), [PPC Land on AdCP](https://ppc.land/ad-context-protocol-adcp-launches-for-advertising-automation/), [PPC Land on Q3 2026](https://ppc.land/pubmatic-swings-to-5-5m-profit-as-revenue-gains-17-in-q3/), [PubMatic on LinkedIn](https://www.linkedin.com/company/pubmatic)
