## What ChatGPT Search Console is

ChatGPT Search Console is a free-standing web report that shows which pages of your site ChatGPT opens, which ones OpenAI's search crawler reads, and where OpenAI's bots get errors. It is laid out like Google Search Console. It reads the data from your Cloudflare account, so your site has to run through Cloudflare. It is an independent project, not affiliated with OpenAI or Google, and its official site is chatgptsearchconsole.com.

The project is run by Pedro Dias, who also works on this index with HYPD. Read this page as a description of a related product, not as an independent view.

*This profile is based on the ChatGPT Search Console home page and privacy page, checked on 22 December 2026. We have not tested it ourselves.*

| | ChatGPT Search Console |
| --- | --- |
| **Price** | Not stated on the site |
| **Needs** | A site that runs through Cloudflare. Any plan, including Free |
| **History** | Up to 30 days |
| **Access** | Read-only. It cannot change your Cloudflare account |
| **Data storage** | None. The report is read from Cloudflare each time you open it |
| **Runs** | Pedro Dias, Lisbon, Portugal |

## What the report shows

Each report matches one you know from Google Search Console:

- **Live fetches:** how often ChatGPT opened one of your pages because someone asked it something. The site says this does not prove your page was cited.
- **Search crawls:** visits from OAI-SearchBot, the crawler that lets pages appear in ChatGPT search. It also lists sitemap pages the crawler has not reached.
- **Clicks from ChatGPT:** visits from a link in ChatGPT.
- **Blocked or failed:** pages that returned a 403, 404 or server error to OpenAI's bots.

OpenAI's four documented bots (ChatGPT-User, OAI-SearchBot, GPTBot and OAI-AdsBot) are kept apart. Each visit is checked against the IP addresses OpenAI publishes, and visits that do not match are left out.

## What it does not show

The site says plainly that it does not show the prompts people type, an average position, or true impressions, because OpenAI does not share them. It also does not track brand mentions. For mentions, it points businesses to OpenAI's Business Hub.

## Limits

- **Cloudflare only.** Sites that do not run through Cloudflare cannot use it. The site gives manual steps with server logs and GA4 instead.
- **Clicks need more.** Cloudflare shares referrers on paid plans only. On the Free plan, clicks need a HYPD connection to Google Analytics. Without either, the report shows a dash.
- **Estimates.** Cloudflare sometimes samples visits, so older days can be estimates. The report marks them.
- **Short history.** Nothing is stored, so there is no history beyond 30 days.

## Who it suits, and who it does not

**A good fit:** a site on Cloudflare that wants to see, page by page, whether ChatGPT can reach and is opening its content.

**A poor fit:** a team that wants to know how often ChatGPT, Gemini or Perplexity mention its brand. Prompt trackers do that.

## Alternatives to ChatGPT Search Console

| Tool | Consider it if |
| --- | --- |
| [Peec AI](/tools/peec-ai) | You want to track brand mentions across several AI assistants, from $95 a month |
| [Promptwatch](/tools/promptwatch) | You want mention tracking plus reports on AI visits to your site |

## Sources

[ChatGPT Search Console home page](https://chatgptsearchconsole.com/), [privacy page](https://chatgptsearchconsole.com/privacy)
