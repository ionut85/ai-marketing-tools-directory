## What IAB Tech Lab ARTF is

ARTF, the Agentic Real Time Framework, is a free technical standard from IAB Tech Lab. It lets one ad tech company run its software inside another company's ad auction, so data does not have to travel between them first. Version 1.0 is final. It was first published as the Agentic RTB Framework, and both names refer to the same standard.

*This profile is based on the ARTF page, specification, code repository and announcements from IAB Tech Lab, plus reporting by PPC Land and MarTech, checked on 20 December 2026. We have not tested it ourselves.*

| At a glance | |
|---|---|
| Publisher | IAB Tech Lab, a nonprofit that writes technical standards for digital advertising |
| Current version | 1.0, announced as final on 12 August 2026 |
| Next version | 2.0, under discussion in the working group |
| Price | Free to read and use |
| License | Creative Commons Attribution 3.0 for the specification. The v1.0 sample code uses the AGPL |
| Built for | Engineers and product managers at ad exchanges, bidding platforms and data companies |

## The problem it solves

Many online ads are sold by real-time bidding, or RTB. As a page loads, an ad exchange sends details of the ad space to possible buyers. Their software replies with bids, and the exchange picks a winner.

Extra checks, such as spotting fraud or matching an audience, often mean a call to another company's servers. Each call adds delay, and each partner can need its own custom connection.

ARTF moves the partner's software to the auction instead. The partner packs its program into a **container**, a sealed package holding the code and everything it needs to run. The exchange or bidding platform, called the host, runs that container on its own systems.

## How it works

- The host sends the container only the auction data it has agreed to share.
- The container replies with proposed changes, such as adding an audience segment, turning on a deal or adjusting a bid.
- Each change carries an **intent**, a label saying what it is for.
- The host accepts or rejects each change. The final decision stays with the host.

By default, the container cannot reach any outside network. The specification says the two companies may agree exceptions.

The word "agentic" needs care here. The specification says its main focus is one service talking to another. AI models directing these services is described as something "also envisioned" as the technology matures. ARTF is not a chatbot that buys ads.

## Is it really 80% or 90% faster?

IAB Tech Lab has published both numbers, and both are its own claims.

- In November 2025, its press release said ARTF was designed to cut the time for bid requests and responses by up to 80%. MarTech, citing the Tech Lab, put that at 600 to 800 milliseconds falling to about 100.
- A February 2026 Tech Lab article on its wider agentic program says ARTF cuts latency, meaning delay, by 90%.

We found no published test method behind either figure. PPC Land also notes that the 90% is not independently measured.

## Version and status

The specification entered public comment on 13 November 2025, with comments open until 15 January 2026. The final release was announced on 12 August 2026.

According to the Tech Lab, the final version added a way for one ARTF service to call others and merge their answers. It also added sample code in the Rust programming language and clearer rules for health checks.

## Who is using it

IAB Tech Lab says a number of companies run version 1.0 in production. It does not publish a full list. These are the public examples we found:

| Company | What is reported |
|---|---|
| Index Exchange and Bedrock Platform | Bedrock's bidder went live inside Index's data centers on 21 April 2026, on infrastructure PPC Land describes as aligned with ARTF |
| PubMatic | The Tech Lab says its Decision Fabric product is powered by ARTF containers |
| The Trade Desk | In November 2025 one of its engineers said it was looking to implement ARTF. We found no later confirmation |

A December 2026 case study covers PubMatic and Bedrock. It reports that publishers had three times as many ads bought, and that the advertiser had an 80% lower effective CPM (cost per thousand ads). These are the companies' own results.

The specification names contributors from Index Exchange, Chalice, The Trade Desk and OpenX.

## How ARTF differs from AdCP and AAMP

| Standard | What it covers | Speed |
|---|---|---|
| ARTF | Partner software running inside a live auction | Milliseconds |
| [AdCP (Ad Context Protocol)](/tools/adcp) | AI agents planning, buying and reporting on campaigns. Run by a separate group, AgenticAdvertising.org | Seconds to days |
| AAMP | The Tech Lab's umbrella program. It includes ARTF, buyer and seller agent tools and a registry of agents | Covers both |

AAMP followed the January 2026 [IAB Agentic Advertising Roadmap](/tools/iab-agentic-advertising-roadmap). ARTF and AdCP do different jobs, so a company could use both.

## How to get it

Read the specification on the Tech Lab's website or on GitHub. No login is needed. Building with it takes engineers who know containers and OpenRTB, the common language of ad auctions. You also need a host willing to run your container.

One snag for developers: on 18 December 2026 the code was moved out of the main repository. The instructions now point to a separate ARTF-SDK repository, which returned a "not found" page when we checked. The earlier sample code is still in the v1.0 release. It carries a stricter license, the AGPL, so have a lawyer check it before using it in a product.

## Who it suits

- **Exchanges and bidding platforms** that want to add partners without a custom build each time.
- **Fraud, identity, data and measurement companies** that need to act during the auction.
- **Publishers and advertisers** mostly meet ARTF through their vendors. A useful question to ask is which partner containers run in your auctions, and what they may change.

It does not suit a marketer looking for a tool to run campaigns. For a wider view of where AI fits in marketing, see the [IAB AI in Advertising Use Case Map](/tools/iab-ai-in-advertising-use-case-map).

## What it does not do

- It does not plan, book or report on campaigns.
- It does not make the host tell a partner why a change was rejected, according to PPC Land.
- It does not check that the auction message is still valid after changes are applied, PPC Land also reports.

## Sources

[ARTF page](https://iabtechlab.com/standards/artf/), [ARTF specification](https://github.com/IABTechLab/agentic-real-time-framework/blob/main/SPECIFICATION.md), [ARTF repository](https://github.com/IABTechLab/agentic-real-time-framework), [final release announcement](https://iabtechlab.com/a-milestone-for-the-agentic-advertising-ecosystem/), [public comment press release](https://www.prnewswire.com/news-releases/iab-tech-lab-announces-agentic-rtb-framework-artf-v1-0-for-public-comment-302613712.html), [AAMP explainer](https://iabtechlab.com/framing-the-agentic-advertising-management-protocols-aamp-initiative/), [MarTech on ARTF](https://martech.org/iab-tech-lab-unveils-agentic-rtb-framework-to-boost-real-time-ad-trading-efficiency/), [PPC Land on ARTF](https://ppc.land/artf/), [PPC Land on Bedrock and Index Exchange](https://ppc.land/bedrock-becomes-first-dsp-to-run-its-bidder-inside-an-exchange/), [AdCP FAQ](https://docs.adcontextprotocol.org/dist/docs/3.3.6/faq.md)
