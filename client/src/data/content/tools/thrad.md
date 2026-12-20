## What Thrad is

Thrad is an advertising platform that places paid ads in AI chat products. Brands use it to buy ads next to AI answers. Thrad says these can run in ChatGPT and in its own network of AI apps. Makers of AI apps use it to earn money by showing those ads. The website is thrad.ai, the company is Thrads Corp, and it is based in San Francisco.

*This profile is based on Thrad's website, FAQ, developer docs, privacy policy and terms, plus reports by PPC Land and ADOTAT, checked on 20 December 2026. We have not tested it ourselves.*

Thrad calls itself a DSP and an SSP. A DSP is the tool advertisers buy ads through. An SSP is the tool publishers sell ad space through. Thrad does both. It does not build chatbots.

| | Thrad |
|---|---|
| **Type** | Ad platform and ad network for AI chat apps |
| **For** | Advertisers and agencies; makers of AI apps |
| **Where ads run** | ChatGPT and its own network of AI apps, according to Thrad |
| **Formats** | Card, product carousel and poll |
| **You pay for** | Views (CPM) or clicks (CPC), set by auction |
| **Minimum spend** | None on self-serve; managed service from $10,000 a month |
| **Founders** | Andrea Tortella (CEO) and Marco Visentin (CTO) |
| **Founded** | 2025, according to its LinkedIn page |

## How it works for advertisers

You give Thrad a web address or product feed. Its Autopilot feature drafts the ads, and you set themes, bids and limits. Thrad says nothing goes live until you submit it.

When someone chats in a connected app, Thrad reads the conversation, runs an auction and picks an ad that fits the topic. You can block topics with negative prompts and keywords.

Thrad bans some categories, including adult content, weapons and political ads. Alcohol, pharma, finance, gambling and dating need approval first. It also says ads are kept out of sensitive chats, such as a mental health crisis.

## How it works for AI app makers

Your server sends Thrad the conversation and details about the user's device. Thrad sends back an ad as plain data, and your app draws it. You earn a share of the revenue, paid 30 days after the end of each month. Thrad does not publish the percentage.

The FAQ describes self-serve setup by API or SDK (ready-made code). The developer docs say something different: access is "limited to approved partners", and you email the company to get in.

Thrad also runs a Monetization Fund of up to $1 million. This is advertiser spend sent to chosen apps. Thrad's own page says it is neither a grant nor an investment.

## Pricing

Every placement is sold by auction, so there is no fixed price list. Thrad's FAQ gives typical results of $0.50 and up per click and $10 and up per 1,000 views. It says these vary by industry and creative. Paying per sale or sign-up (CPA) is marked "Not live yet".

## Ad labels: what the pages say

Thrad's safety policy says every ad must be clearly marked as paid, and its docs tell apps to always show the "Sponsored by" label.

Its pages disagree on where the ad sits. The homepage says ads go "natively inside AI responses". The Trust Labels page says sponsored content appears "alongside AI-generated answers, not within them". Ask to see a live example in the app you care about.

## Privacy: claims and docs do not match

| Thrad's website says | Thrad's developer docs say |
|---|---|
| Conversation content is not kept beyond what is needed to serve the ad | Sending a user ID turns on "user-linked transcript storage" |
| Ads are chosen by context only, with no personal data | A user ID also turns on "user-based retargeting" (showing ads based on past activity) |
| No cross-site tracking or third-party profiles | Apps can send hashed (scrambled) emails and phone numbers to recognise people across publishers |

These extras are optional. An app can leave out the user ID and still show ads matched to the chat. The public privacy policy covers Thrad's website and does not explain how chat data from partner apps is handled. App makers should settle this in the contract before sending any conversations.

## Other limits

- **Its ChatGPT route isn't explained.** Thrad's site doesn't say how it buys ads there, or whether OpenAI has approved it as a partner. OpenAI also sells ChatGPT ads directly, so ask before you commit a budget.
- **Reach is not proven.** Thrad claims to reach over one billion users a month. PPC Land noted that it gave no method for that number.
- **Funding is unclear.** We found no announced investment round. In October 2026, ADOTAT wrote that Thrad had raised none on the record.
- **Ads are not recommendations.** Thrad says that buying an ad does not make an AI assistant recommend you.
- **Young users.** The docs say under-18s get no ads, but this depends on the app sending an age.

## Who it suits

**A good fit for** advertisers who want to test ads in several AI apps with a small budget, and for AI apps with enough chat traffic to earn from ads.

**A poor fit if** you only want ChatGPT ads and are happy to buy them from OpenAI, if you must pay per sale, or if you cannot share user conversations with another company.

## Alternatives

| Tool | Consider it if |
|---|---|
| [Koah](/tools/koah-labs) | You want another ad network built for AI apps, with options for both app makers and advertisers |
| [Velocity](/tools/velocity-io) | You run an AI app and want several ad sources to compete for each placement |
| [Ryze AI](/tools/ryze-ai) | You want AI to manage your Google, Meta and ChatGPT ad accounts, rather than a new ad network |

## Sources

[Thrad](https://www.thrad.ai/), [About](https://www.thrad.ai/about), [Pricing](https://www.thrad.ai/resources/pricing), [FAQ](https://www.thrad.ai/blog/faq), [ChatGPT ads](https://www.thrad.ai/chatgpt-ads), [Autopilot](https://www.thrad.ai/autopilot), [Trust Labels](https://www.thrad.ai/trust-labels), [Safety](https://www.thrad.ai/safety), [Monetization Fund](https://www.thrad.ai/monetizationfund), [Privacy policy](https://www.thrad.ai/privacy), [Terms](https://www.thrad.ai/terms), [Developer docs](https://docs.thrad.ai/introduction), [User identification docs](https://docs.thrad.ai/api/guides/user-identification-v2), [Bid request docs](https://docs.thrad.ai/api/api-reference/bid-request-v2), [LinkedIn](https://www.linkedin.com/company/thrad-ai), [PPC Land](https://ppc.land/thrad-commits-1m-in-ad-spend-to-ai-chat-apps-testing-in-chat-ads/), [ADOTAT](https://new.adotat.com/p/thrad-million-fund-faq-isnt-one)
