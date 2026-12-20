## What AdCP is

AdCP, short for Ad Context Protocol, is a free, open standard that lets AI agents plan, buy, sell and report on advertising with each other. An agent here means AI software that carries out tasks for a person or company.

It is a set of rules, not software you log in to. Ad platforms, publishers and agencies build it into their own systems. A buyer's agent can then ask any of them for ad space in the same way.

*This profile is based on AdCP's documentation, code repository and public member data, plus reports by PPC Land and Marketing Brew, checked on 20 December 2026. We have not tested it ourselves. HYPD, which owns this index, is a member of the group that runs AdCP.*

| | AdCP |
| --- | --- |
| Run by | AgenticAdvertising.org, a US nonprofit founded in 2025 |
| Launched | 15 October 2025 |
| Current version | 3.3, published 3 December 2026 (latest patch: 3.3.6) |
| Next version | 4.0, in beta, planned for early 2027 |
| Cost | Free to use, under the Apache 2.0 license |
| Built on | MCP and A2A |

ADCP also stands for acoustic Doppler current profiler, a device that measures water currents. That is unrelated.

## What problem it solves

Without a standard, an AI agent needs a custom connection to every ad platform. AdCP gives them shared commands, such as `get_products` to see what a seller offers and `create_media_buy` to book it.

It builds on MCP, the Model Context Protocol, which lets AI assistants call outside tools. MCP carries the message. AdCP defines what the message says. It also works over A2A, a standard for agents talking to agents.

## The main parts

- **Media Buy:** find ad space, book campaigns and get delivery reports.
- **Creative:** build, preview and manage ads.
- **Signals:** find and switch on audience data.
- **Accounts:** who is buying and how they are billed.
- **Governance and Brand:** brand rules, content standards and approvals.
- **Sponsored Intelligence:** paid brand experiences inside AI assistants. This part is still experimental.
- **Trusted Match:** chooses which agreed campaign to show at the moment an ad is served.

## Which companies and platforms support AdCP?

Membership, a test and a working product are different things, so this list separates them. These are the better-known names.

| Status | Companies | What is public |
| --- | --- | --- |
| **Live** | Triton Digital | Sells a seller agent for audio publishers, TAP Agentic, since December 2026 |
| **Public agent, passing checks** | InMobi, BidMachine, TeqBlaze, Publink | Seller agents in AdCP's public registry that passed their last check |
| **Public agent, failing checks** | Equativ, LoopMe, [Swivel AI](/tools/swivel-ad-server) | Agents in the registry that failed their last check |
| **Used in a campaign or test** | PubMatic | Supported a Butler/Till campaign for the drinks brand Clubtails, says Marketing Brew |
| | Magnite, and Scope3 (now [Apostra](/tools/buyer-agent-scope3)) | Magnite's seller agent dealt with Scope3's buyer agent in a December 2025 test, says PPC Land |
| | LG Ad Solutions | Supplied the ad space for what AgenticAdvertising.org calls the first agent-to-agent buy |
| **Announced** | Samba TV | An [audience server](/tools/samba-tv-adcp) built on AdCP |
| **Member only, as far as we can see** | Yahoo, Optable, WPP, Adobe, DoubleVerify, News Corp | In the member directory, with no public agent |

The six founding members were Yahoo, Optable, PubMatic, Scope3, Swivel and Triton Digital. Magnite, LG Ad Solutions and Samba TV joined at launch.

The public registry held 37 agents from 27 members on the day we looked. Twelve passed the automated checks, 17 were marked degraded, six failed and two had no result. Results change daily, some checks were months old, and companies can also run private agents.

The site says "173+ companies have joined". Its public directory has 173 entries, but many are individual people, not companies. We did not find Google, Meta, Amazon or The Trade Desk in it. In September 2026 the group's board president told Marketing Brew that major ad-buying platforms (DSPs) were only "dabbling".

## Who governs it

AgenticAdvertising.org has four voting groups: brands, agencies, publishers and technology providers. Its board was announced in September 2026 with 22 of 40 seats filled. The president is Benjamin Masse of Triton Digital.

The official pages don't fully agree. The FAQ still lists a four-person interim board, due to be replaced by an elected one in May 2026. The About page says an appointed board still governs. Scope3 also lent the group its seed funding.

## AdCP and the IAB Tech Lab

They are separate, and they overlap. The IAB Tech Lab runs the older ad standards, such as OpenRTB for live auctions. AdCP reuses some of them and doesn't replace OpenRTB.

The Tech Lab also has its own agent standards, called AAMP, which grew out of the [IAB Agentic Advertising Roadmap](/tools/iab-agentic-advertising-roadmap). Many articles say AdCP handles planning and AAMP handles auctions. The Tech Lab's chief operating officer calls that incorrect, because both cover discovery, negotiation and ordering. AdCP's own FAQ says the two overlap and can't talk to each other directly.

[IAB Tech Lab ARTF (Agentic Real Time Framework)](/tools/iab-artf-v1) is one part of AAMP. It does a narrower job: running partner software inside an ad exchange during an auction.

## How you would use it

- **Marketers** don't need to build anything. Ask your agency or ad platform whether it supports AdCP, which version, and where a person approves spending.
- **Publishers** can use a vendor's seller agent or run the open-source [Prebid Sales Agent](/tools/prebid-salesagent). Its own page calls it alpha software, so test it first.
- **Ad tech companies** can start with the free, open-source code kits on GitHub.
- **Anyone learning** can take the Basics certification free, taught by [Ask Addie](/tools/ask-addie). Higher levels need membership, from $50 a year.

You don't have to be a member to use AdCP.

## What it doesn't do

- **It doesn't move money.** Invoices, payment and disputes happen outside it.
- **It doesn't measure results.** It passes on delivery data, and your own tools handle attribution.
- **It doesn't carry a standard consent signal.** Each company stays responsible for privacy law.
- **It doesn't protect agents from being tricked.** The docs leave defense against malicious instructions to each operator.
- **It isn't settled.** The FAQ calls it "stable and production-ready", but campaign governance is still experimental and 4.0 can remove older features.

## Sources

[AgenticAdvertising.org](https://agenticadvertising.org/), [About](https://agenticadvertising.org/about), [membership](https://agenticadvertising.org/membership), [member directory](https://agenticadvertising.org/members), [agent registry](https://agenticadvertising.org/registry/), [AdCP FAQ](https://docs.adcontextprotocol.org/dist/docs/3.3.6/faq.md), [roadmap](https://docs.adcontextprotocol.org/dist/docs/3.3.6/reference/roadmap.md), [known limitations](https://docs.adcontextprotocol.org/dist/docs/3.3.6/reference/known-limitations.md), [GitHub](https://github.com/adcontextprotocol/adcp), [launch release](https://samba.com/newsroom/industry-coalition-launches-ad-context-protocol-adcp-open-standard-for-agentic-advertising-infrastructure), [Triton release](https://podnews.net/press-release/triton-tap-agentic), [PPC Land on Magnite](https://ppc.land/magnite-builds-seller-agent-into-springserve-for-ai-driven-ad-buying/), [Marketing Brew](https://www.marketingbrew.com/stories/agentic-advertising-trade-group-adcp), [IAB Tech Lab on AAMP and AdCP](https://iabtechlab.com/clarifying-the-aamp-scope-why-so-many-aamp-vs-adcp-comparisons-miss-the-mark/), [Prebid Sales Agent](https://github.com/prebid/salesagent)
