## What Claude Plugins is

Claude plugins are add-on packages for Claude, the AI assistant made by Anthropic. One plugin can bundle instructions for a type of work, links to the apps you use, and ready-made commands, so you add everything at once. Anthropic makes some of them, including a free marketing plugin. Most come from other companies and developers.

They began in Claude Code, Anthropic's coding tool, in October 2025 and reached Claude Cowork in January 2026. They now work in ordinary Claude chat too, so you don't need to be a developer to use one.

*This profile is based on Anthropic's help center, product documentation, marketplace and GitHub pages, checked on 20 December 2026. We have not tested it ourselves.*

## At a glance

| | Claude plugins |
| --- | --- |
| Where to browse | [Claude Marketplace](https://claude.com/marketplace/plugins) |
| Price | No separate charge from Anthropic that we found. Connected apps may need their own paid plan |
| Plans | All Claude plans in chat. Cowork and Claude Code need a paid plan |
| Marketing plugin | 8 skills and links to 12 apps, made by Anthropic |
| Launched | 9 October 2025, for Claude Code |

## Plugin, skill, connector or extension?

"Claude extensions" can mean several things. These are the ones that get mixed up:

| Name | What it does | Example |
| --- | --- | --- |
| **Skill** | Written instructions that tell Claude how to do a task | Your format for a weekly report |
| **Connector** | Lets Claude read from or act in another service. It runs on a standard called MCP, so you may see "MCP server" | HubSpot or Google Drive |
| **Plugin** | A package that can hold skills, connectors, commands and helper agents | Anthropic's marketing plugin |
| **Desktop extension** | A connector that runs on your own computer, inside the Claude desktop app | Access to local files |

Claude in Chrome is separate again. It is a browser extension that lets Claude click and type on web pages.

If you only need one app, add its connector. If you only want Claude to follow your process, add a skill. A plugin makes sense when you want several pieces together.

## Where plugins work

| Place | What loads | Plan |
| --- | --- | --- |
| Claude chat | Skills, commands and online connectors | All plans, including Free |
| Cowork | Those, plus helper agents and automatic actions called hooks | Paid |
| Claude Code | Everything a plugin can contain | Paid |

On paid plans with the newer combined chat and Cowork experience, chat loads helper agents and hooks too.

Plugins you add in the Claude app are saved to your account and also reach Claude Code when you sign in there. It doesn't work the other way. A plugin installed from the Claude Code command line stays on that computer.

On Team and Enterprise plans, an owner decides which plugins people can add and sets up their connectors.

## How to add a plugin

**In the Claude app:** open Customize, then Plugins, then Discover. Choose a plugin, read what it contains and select Add. Then sign in to any connectors you want.

**In Claude Code:** type `/plugin` to browse, or `/plugin install` followed by the name.

### What is a Claude Code plugin marketplace?

It is a catalog of plugins, usually kept on GitHub. Claude Code adds Anthropic's official one for you, and you can add others. This is different from Claude Marketplace, the website where you browse plugins and partner products.

## What the marketing plugin contains

Anthropic's plugin has eight skills:

- **Content:** draft-content, content-creation and email-sequence
- **Planning:** campaign-plan and competitive-brief
- **Checking:** brand-review and seo-audit
- **Reporting:** performance-report

Its listing shows connectors for Slack, Canva, Figma, HubSpot, Amplitude, Notion, Ahrefs, Similarweb, Klaviyo, Supermetrics, Gmail and Google Calendar. You don't have to connect them all, but a skill can't use an app's data until you do.

There is no direct Google Ads or Meta Ads connector in it. Its ad reporting route is Supermetrics, or figures you supply.

The plugin's GitHub guide is out of date. It names skills such as `brand-voice` and `campaign-planning` that are no longer in the folder. Trust the marketplace page instead.

## Are third-party plugins safe?

Treat them like any software you install. Anthropic says a Claude Code plugin can run code on your computer with your own level of access.

| Question | What to know |
| --- | --- |
| **Does Anthropic check them?** | Plugins in its directory get automated checks and a security scan for every version. Plugins you upload or add from someone else's marketplace don't, though companies on the Enterprise plan can turn on their own scan |
| **Does "verified" mean safe?** | No. For a plugin, it means Anthropic has confirmed who the developer is. For a connector, it means Anthropic tested the tools, but its own documentation says this isn't a security audit |
| **Can they change later?** | Yes. Updates can arrive automatically, so what you reviewed may not be what you run next month |
| **What can go wrong?** | Instructions hidden in a web page or email could trick Claude into acting. The more accounts you connect, the more it could reach |

Before adding one, check who made it, read its contents and connect only the accounts it needs. Keep approval switched on for anything that sends, publishes or spends.

## Who it suits

**A good fit** for marketers who already use Claude and keep explaining the same process to it, and for teams that want everyone working from one setup.

**A poor fit** if you don't use Claude, or want a finished marketing product with its own dashboard.

## Alternatives

| Tool | Consider it if |
| --- | --- |
| [Marketing Skills by Corey Haines](/tools/corey-haines-marketingskills) | You want far more marketing depth. It has 53 free skills and can be installed as a Claude Code plugin |
| [Supermetrics](/tools/supermetrics) | Your main need is marketing data from many sources, in reports or in Claude |
| [Zapier Agents](/tools/zapier-agents) | You want agents that work across thousands of apps without depending on Claude |

## Sources

[Use plugins in Claude](https://support.claude.com/en/articles/13837440-use-plugins-in-claude), [Plugins overview](https://claude.com/docs/plugins/overview), [Connectors, skills and plugins](https://claude.com/docs/extend/overview), [Support by app](https://claude.com/docs/plugins/platform-support), [Desktop extensions](https://claude.com/docs/connectors/custom/add-unlisted), [Connector labels](https://claude.com/docs/connectors/verification), [Directory review](https://claude.com/docs/directory/publish), [Plugin security](https://code.claude.com/docs/en/plugins/security), [Claude Code plugins](https://code.claude.com/docs/en/plugins/overview), [Marketing plugin](https://claude.com/marketplace/plugins/marketing), [Marketing plugin on GitHub](https://github.com/anthropics/knowledge-work-plugins/tree/main/marketing), [Claude plans](https://claude.com/pricing), [Launch post](https://claude.com/resources/articles/claude-code-plugins), [Cowork launch post](https://claude.com/resources/articles/cowork-plugins).
