## What Singular MCP is

[Singular MCP](https://support.singular.net/hc/en-us/articles/37923459892507-Singular-MCP) is the official Model Context Protocol (MCP) server for Singular's mobile attribution and marketing analytics platform. It lets AI clients translate natural-language questions into Singular API queries and return aggregated campaign data with extra context.

All customer-facing tools are **read-only** and run with the permissions of the signed-in Singular user.

*This profile is based on Singular's Help Center article (updated 18 December 2026), Singular's pricing page and the official MCP Registry entry, checked on 23 December 2026. We have not tested the tool ourselves.*

## At a glance

| | Singular MCP |
| --- | --- |
| **Endpoint** | `https://mcp.singular.net/mcp-server/mcp` (SSE and Streamable HTTP) |
| **Authentication** | OAuth via your Singular account (`mcp:read` scope) |
| **Capabilities** | 17 read-only tools across reporting, configuration, troubleshooting and SDK help |
| **Data scope** | Aggregated report data only (no user-level data) |
| **Supported clients** | ChatGPT (incl. Developer Mode Beta), Claude & Claude Code (paid), Cursor, VS Code Copilot, Gemini CLI |
| **Singular plans** | Free (up to 15,000 paid conversions), Growth ($0.05/conversion), Enterprise (custom) |
| **Model training** | Data passed through the MCP is not used for model optimization or training by Singular |

## Available tools (17)

According to Singular's documentation (updated 18 December 2026), the server exposes 17 read-only tools:

- **Reporting (3):** `get_report`, `get_supported_fields`, `get_fields_availability`.
- **Configuration (7):** `get_apps`, `get_data_connectors`, `get_audience_segments`, `get_audience_distributions`, `get_fraud_rules`, `get_singular_link_domains`, `get_skan_conversion_models`.
- **Troubleshooting (5):** `get_data_connector_availability`, `get_data_connector_future_availability`, `get_data_connector_creative_permission_errors`, `get_etl_availability`, `get_partner_configuration_changes`.
- **SDK (2):** `get_sdk_integration_skill`, `read_sdk_integration_reference`.

## Privacy and pricing

Singular states that context data is encrypted in transit and at rest, and that it logs only metadata (tool used, AI client, user/account, success and duration) — not your prompts, tool inputs or returned data.

Singular's Help Center article does not list a separate MCP fee, though it notes you need a Singular account (and a paid Claude or GitHub Copilot subscription where applicable). On [Singular's pricing page](https://www.singular.net/pricing/) (checked 23 December 2026):

- **Free:** $0/conversion up to 15,000 paid conversions (no credit card required).
- **Growth:** $0.05/conversion, adding technical support, onboarding and optional ETL add-ons.
- **Enterprise:** Custom pricing with SLA, cross-device attribution, 365-day cohorts, SSO and optional Private Cloud.

Note: Singular's pricing page does not explicitly state whether MCP access is included on the Free tier. Browse related tools in [Attribution](/category/measure/attribution) or compare with [AppsFlyer Agentic AI Suite](/tools/appsflyer-agentic-ai).

## Sources

- [Singular MCP for AI Clients (Help Center, updated 18 December 2026)](https://support.singular.net/hc/en-us/articles/37923459892507-Singular-MCP) (checked 23 December 2026)
- [Singular Pricing and Plans](https://www.singular.net/pricing/) (checked 23 December 2026)
- [Official MCP Registry: net.singular/mcp-server](https://registry.modelcontextprotocol.io/v0.1/servers?search=net.singular%2Fmcp-server) (checked 23 December 2026)
