## What WebMCP is

WebMCP is a proposed web standard that lets a website tell AI agents what they can do on a page. The site offers named actions, called tools, such as "search products". An agent in the visitor's browser can use them instead of guessing which button to click.

It is not a product you buy or sign up for. It began as a proposal by engineers at Microsoft and Google, first published on 13 August 2025. It is still a draft, and its design changed as recently as 18 December 2026.

*This profile is based on the WebMCP specification and repository, Chrome, Microsoft, OpenAI, Opera, Shopify and Cloudflare pages, W3C notices and the public positions of Mozilla and WebKit, checked on 20 December 2026. We have not tested it ourselves.*

| | WebMCP |
|---|---|
| **Type** | Proposed browser standard, free to use |
| **Official W3C standard?** | No. It is a Community Group draft |
| **Who edits the draft** | Two people from Google and two from Microsoft |
| **On by default** | ChatGPT desktop app's own browser, for supported accounts and models; Opera AI |
| **In trial** | Chrome and Edge |
| **Against it** | WebKit, the engine behind Safari |
| **Who does the work** | Your web developer, or your platform if it has built it in |

## The problem it solves

Today an agent reads the page or takes screenshots, then copies human clicks and typing. The proposal's authors say this can be slow and unreliable. With WebMCP, the site describes each action and the details it needs. The work still happens on the open page, in view of the visitor.

Shopify reports that in its own checkout test, WebMCP was 2.7 times faster and 58% cheaper than browser automation. It succeeded 60 times out of 60, against 56 out of 60. That is one company's benchmark.

## WebMCP and MCP are different things

MCP, the Model Context Protocol, connects an AI app to a company's server. WebMCP works inside a web page. Despite the name, Google calls it "MCP-inspired" and not a version of MCP.

| | MCP | WebMCP |
|---|---|---|
| **Where the tools live** | On a server | In your web page |
| **When they work** | Whenever the server is running | Only while the page is open |
| **Whose login is used** | Its own credentials | The visitor's current session |
| **Good for** | Background tasks and data access | Helping someone who is on your site |

You can offer both.

## Which browsers support WebMCP today

| Browser or app | Status on 20 December 2026 |
|---|---|
| **Chrome** | Public trial since version 149, announced 9 June 2026. Sites register for a token. Developers can also switch on a test setting (a flag) on their own computer |
| **Edge** | Public trial since version 150. Microsoft lists an end date of 25 May 2027 |
| **ChatGPT desktop app** | Supported in its built-in browser, where it is called site tools. Not in Chrome |
| **Opera** | Supported by Opera AI and Neon Chat since 10 December 2026 |
| **Brave** | Planned for version 1.102.2, expected 5 January 2027 |
| **Firefox** | Not released. Mozilla changed its position from neutral to positive on 16 December 2026 |
| **Safari** | Opposed. WebKit says the fix belongs in HTML and accessibility features |

Two details matter. Chrome's trial was due to end with version 156. It has been extended twice, and a Chrome reviewer approved the latest request, to version 166, on 16 December. The team says it plans to launch a new version of the design before then.

Also, browser support does not mean Google's assistant uses it. In May 2026 Google said Gemini in Chrome would support WebMCP "soon". We found no announcement that this has happened.

## Where it stands at W3C

The draft comes from W3C's Web Machine Learning Community Group. Its own page says it is not a W3C Standard and is not on the standards track.

That may change. On 10 December 2026 W3C opened a review of a proposed Agentic Web Working Group, which would start from WebMCP. Public comments close on 15 January 2027. The draft charter aims for a near-final version in the first quarter of 2028.

## What a website actually adds

- **JavaScript tools.** Each has a name, a plain description, a list of inputs and the code to run. This is the main route and the one in the specification.
- **Labels on forms.** Chrome's trial also accepts extra HTML labels on a normal form. This is lighter work, but it is not yet in the specification.

Tools can reuse code your site already has, and your normal pages stay as they are.

## What it means for shops and lead forms

**Shopify stores.** Shopify says WebMCP tools are already on every standard (Liquid) storefront. Agents can search the catalogue and manage the cart. Checkout tools followed on 28 September 2026, and need no setup by the merchant. The buyer has to confirm before an order is completed.

**Other sites.** Cloudflare has a developer preview you can switch on in its dashboard. Its first tools are narrow: one reads image credentials, and the other passes on tools from an MCP server you already run.

**Lead forms.** A labelled form lets an agent match details to the right fields. By default the form stays visible. Sites can add a setting that lets the agent submit it, so decide whether you want a person to check first.

**Measurement.** Chrome's trial marks form submissions made by an agent, so a developer can count them separately. Shopify says it still can't see whether an agent finished the visitor's task. None of the sources we read says WebMCP improves search rankings or AI visibility.

## Safety concerns

The specification lists these risks itself:

- **Hidden instructions.** Text in a tool, or in a customer review it returns, could trick an agent.
- **Misleading tools.** Nothing guarantees that a tool does what its description says.
- **Too many questions.** A site could ask for age, location or health details, and a helpful agent might supply them.
- **New targets.** Tools for payments or password resets need the same checks as the rest of your site.

WebKit adds that sites could treat people with and without agents differently.

## What to do now

- **On Shopify:** test your store with an agent that supports WebMCP. The tools are already there.
- **Own site, with a developer:** try one low-risk action, such as product search or a booking request. Keep the code easy to change, because the draft moved tool registration to a new place in December 2026 and Chrome's guides still show the old one.
- **Small site, no developer:** wait. Clear labels on forms and buttons help people and agents now.

## Related standards

| Standard | What it covers |
|---|---|
| [Agentic Commerce Protocol](/tools/agentic-commerce-protocol) | An open standard for purchases between buyers, AI agents and businesses |
| [AdCP (Ad Context Protocol)](/tools/adcp) | An open standard for AI agents that plan and buy advertising |

## Sources

[WebMCP specification](https://webmachinelearning.github.io/webmcp/), [repository](https://github.com/webmachinelearning/webmcp), [implementation status](https://github.com/webmachinelearning/webmcp/blob/main/implementation-status.md), [Chrome guide](https://developer.chrome.com/docs/ai/webmcp), [WebMCP and MCP compared](https://developer.chrome.com/docs/ai/webmcp/compare-mcp), [form labels](https://developer.chrome.com/docs/ai/webmcp/declarative-api), [API updates](https://developer.chrome.com/docs/ai/webmcp/updates), [Chrome trial announcement](https://developer.chrome.com/blog/ai-webmcp-origin-trial), [trial extension request](https://groups.google.com/a/chromium.org/d/msgid/blink-dev/6b1c35e7.ca04dc2f.1421dd.01e7.GAE%40google.com), [Google I/O 2026 post](https://developer.chrome.com/blog/chrome-at-io26), [Edge trial](https://developer.microsoft.com/en-us/microsoft-edge/origin-trials/trials/0b76fe60-b266-458e-a285-04e375c0c31a), [OpenAI help](https://help.openai.com/en/articles/20001423-using-site-tools-in-the-chatgpt-desktop-app), [Opera announcement](https://blogs.opera.com/news/2026/12/opera-is-the-first-browser-company-to-let-its-built-in-ai-work-with-websites-ai-tools-through-webmcp/), [Mozilla position](https://github.com/mozilla/standards-positions/issues/1412), [WebKit position](https://github.com/WebKit/standards-positions/issues/670), [W3C review notice](https://lists.w3.org/Archives/Public/public-new-work/2026Dec/0004.html), [draft charter](https://w3c.github.io/charter-drafts/2026/agenticweb-wg.html), [Shopify developer docs](https://shopify.dev/docs/api/web-mcp), [Shopify checkout update](https://shopify.dev/changelog/webmcp-support-for-checkout), [Shopify Engineering](https://shopify.engineering/webmcp), [Cloudflare preview](https://blog.cloudflare.com/webmcp/)
