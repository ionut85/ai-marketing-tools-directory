## What Velocity is

Velocity is an ad company for AI apps. It puts ads inside AI chats and works with two groups. App makers use it to earn money from free users. Advertisers use it to reach people while they are asking an AI for something. The website is velocity.io, and its code kit for apps is called VelocityAds.

*This profile is based on Velocity's website, blog, privacy policy, documentation homepage and app code listing, plus reports by Ynet, Calcalist and The Next Web and a founder interview on Mobile Dev Memo, checked on 20 December 2026. We have not tested it ourselves.*

| | Velocity |
|---|---|
| **Type** | Ad network and ad auction for AI apps |
| **For** | AI app makers, and advertisers who want to reach their users |
| **Works on** | Android, iOS, Flutter and web |
| **Price** | Not published, and no revenue share is given |
| **How to join** | Contact form; no public self-serve signup that we found |
| **Founders** | Tal Shoham (CEO), Nimrod Zuta (product) and Amir Shaked (operations) |
| **Funding** | $27 million seed round in July 2026; AppLovin invested later that month |

## Which Velocity is this?

Many companies use the name. This page covers the AI ad network at velocity.io. You may be looking for one of these instead:

- **GumGum Velocity** is a display ad format that animates as people scroll a web page. It is made by the ad company GumGum.
- **Velocity, A Managed Solutions Company** sells IT, phone and network services to businesses from Ohio.
- **Velocity at the University of Waterloo** is a startup incubator in Canada.

## What app makers get

Velocity has three main parts:

- **AI Ad Network:** brings in advertisers and matches them to what a user is asking.
- **Mediation:** runs a live auction between several ad sources. App makers can also control where ads go, how often they show, and run A/B tests.
- **Conversation Manager:** reads the chat for intent and is meant to remove personal details before other ad buyers get a signal.

To use it, you add Velocity's code kit to your app. The documentation also lists reporting and management APIs, and an MCP server for the dashboard. MCP is a standard that lets AI assistants use other software.

The pitch is about cost. Each AI answer costs the app maker money, and most users never pay. Velocity says ads can fund a more generous free plan alongside subscriptions.

## What the ads look like

Velocity's site shows these formats:

- Text ads inside the chat, with a button and no image
- Display ads with an image
- A carousel of several brands in one slot
- Short polls
- Ads that fill the wait while the AI is thinking
- Suggested follow-up questions, with a sponsored one mixed in
- Playable ads, such as challenges and promotions

The sample ad on the advertiser page carries a "Sponsored" label. The sponsored follow-up question needs the most care, because it sits among normal suggestions. Ask how it is labelled before you switch it on.

## What advertisers get

You supply brand assets and guidelines. Velocity then writes and designs a version of the ad for each chat. It says every version stays within your guidelines, and that you can see where your ads run.

Its site talks about buying by install, click or action. It names consumer brands, AI tools, games and apps, productivity and developer tools as good fits. Results can be tracked with a website pixel or a server connection.

Velocity doesn't publish a minimum spend, average prices or independent results.

## What data it reads

This is the part to check most carefully.

In the example code for its Flutter kit, each ad request includes a prompt, meaning what the user typed. Velocity says it then filters out personal and sensitive information and sends only anonymised signals to other ad sources.

That promise covers what is passed on. Velocity itself collects more. Its privacy policy, updated on 14 July 2026, lists:

- IP address, device details, time zone and language
- The phone's advertising ID
- Interests and preferences worked out from how someone uses the chatbot
- Purchases or installs reported by advertisers

The policy calls Velocity a data controller, which means it decides how that data is used. It makes the app maker responsible for getting consent where the law requires it. It also says the service is not meant for children, but that an app using it may have users who are children.

Velocity markets to companion and wellness apps too, where chats can be very personal. We found no public list of topics where ads are blocked, so ask for one.

On security, Velocity says it has a SOC 2 Type II report, an outside audit of its controls. You can read it after signing a confidentiality agreement.

## Who is behind it

The three founders used to work at ironSource and Unity, which help mobile games earn money from ads. In an interview published on 8 July 2026, Shoham said he had started Velocity eight months earlier, which points to late 2025. Calcalist reported about 20 staff and a development centre in Israel.

NFX and Red Dot Capital Partners led the $27 million round. AppLovin, a large ad technology company, joined as an investor in July 2026. We found no published amount.

Some of the coverage comes from people close to the company. The Next Web marks its Velocity articles as contributed, and the Mobile Dev Memo host says he is an adviser.

## Who it suits

**A good fit if** you run an AI app with many free users and can talk to a sales team. It also suits advertisers who already buy app installs and want to try AI chats.

**Not a good fit if** you need public prices, or want to run a small test without a sales call. It also isn't the place to buy ChatGPT ads: Velocity describes selling space in the AI apps it works with, and we found no mention of ChatGPT placements. It is a young company, so ask for customer references and payment terms.

## Alternatives

| Tool | Look at it if |
|---|---|
| [Koah](/tools/koah-labs) | You want another ad network built for AI apps, or AI usage costs paid for by ads |
| [Thrad](/tools/thrad) | You want to buy ads across AI chats, with a self-serve option |
| [CloudX](/tools/cloudx) | You publish a mobile or AI app and want a platform for selling its ad space |

## Sources

[Velocity homepage](https://velocity.io/), [For AI publishers](https://velocity.io/ai-publishers), [For advertisers](https://velocity.io/advertisers), [Company](https://velocity.io/company), [Security](https://velocity.io/security), [Contact](https://velocity.io/contact), [Privacy policy](https://velocity.io/privacy-policy), [Free-tier blog post](https://velocity.io/blog/the-ai-free-tier-dilemma), [Documentation](https://docs.velocity.io/), [VelocityAds Flutter package](https://pub.dev/packages/velocity_ads), [Ynet](https://www.ynetnews.com/business/article/by11c2oomml), [Calcalist](https://www.calcalistech.com/ctechnews/article/rjbsaioxfl), [The Next Web on AppLovin](https://thenextweb.com/news/applovin-velocity-ai-monetization-beyond-subscriptions), [Mobile Dev Memo interview](https://mobiledevmemo.com/podcast-building-ad-tech-for-the-chatbot-era-with-tal-shoham/), [GumGum Velocity](https://gumgum.com/blog/introducing-velocity), [Velocity managed solutions](https://velocitymsc.com/), [Velocity incubator](https://www.velocityincubator.com/), [Koah](https://www.koahlabs.com/), [Thrad](https://www.thrad.ai/), [CloudX](https://www.cloudx.ai/)
