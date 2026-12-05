---
name: mcp-category-pointer
description: "Pointer to a library of 21 specialized Mcp skills. Use when working on mcp-related tasks."
risk: none
---

# Mcp Capability Library 🎯

This is a **pointer skill**. The 21 specialized Mcp skills are stored in a hidden vault to keep your startup context minimal.

## Available skills in this category

- **ai-dev-jobs-mcp** — Search indexed AI and ML jobs, inspect listings and employers, match roles, and view salary and market stats via AI Dev Jobs MCP
- **asin-mcp** — Find Amazon ASINs, read current offers and price history, and manage a price watchlist with target-price alerts through Asin's MCP server. Use when the user chooses Asin.
- **autom-mcp** — Get Google, Bing, Brave, DuckDuckGo and Yahoo results as JSON (web, news, maps, shopping, jobs, images, AI Mode) through Autom's MCP server. Use when the user chooses Autom.
- **bowmark** — Use Bowmark when a task depends on what a live website shows right now: current prices, availability or stock, fares and quotes, a site search, or data behind a form or a login. The agent writes a short JavaScript script against typed site functions and gets typed results back.
- **capturekit-mcp** — Take page screenshots or PDFs, extract page content, metadata and links, or get a page summary through CaptureKit's MCP server. Use when the user chooses CaptureKit.
- **chartquery-mcp** — Render Chart.js charts, Mermaid and other diagrams, QR codes, barcodes and thermal printer labels (ZPL, TSC, EPL) as images through ChartQuery's MCP server. Use when the user chooses ChartQuery.
- **cloro-mcp** — Get Google and Bing results with the AI Overview, and ChatGPT, Google AI Mode, Bing AI Mode, Gemini and Meta AI answers with their cited sources, through cloro's hosted MCP server. Use when the user chooses cloro.
- **cowork-to-code-bridge** — Use an already-installed, independently verified cowork-to-code bridge to run narrowly approved actions on the user's own macOS, Linux, or WSL2 machine through a local file queue.
- **desearch-mcp** — Use Desearch MCP when the user chooses Desearch for web research, X posts, people discovery, or company search and enrichment. Confirm before starting billed background tasks.
- **huntapi-mcp** — Read media metadata, or download video and audio the user has the rights to, from public media URLs through HuntAPI's MCP server and its async jobs. Use when the user chooses HuntAPI.
- **keenable-search-mcp** — Search the public web with site and date filters, and read pages with an extraction prompt, through Keenable's keyless MCP server. Use when the user chooses Keenable or its connected tools.
- **mercury-mcp** — Cheatsheet for the Mercury (proton) MCP tools. Use when connected to the Mercury MCP server to look up which mercury_* tool to call for messaging teammates, threads, tasks, automations, or admin team-graph edits.
- **not-human-search-mcp** — Search AI-ready websites, inspect indexed site details, verify MCP endpoints, and discover tools and APIs using the Not Human Search MCP server
- **parallel-search-mcp** — Search the public web and verify sources with Parallel's free Search MCP. Use when the user chooses Parallel or its connected tools for current information and URL extraction.
- **piloterr-mcp** — Get structured JSON from 391 Piloterr scraping endpoints (Amazon, LinkedIn, Zillow, Crunchbase, Google...) through Piloterr's MCP server. Use when the user chooses Piloterr.
- **protect-mcp-governance** — Agent governance skill for MCP tool calls — Cedar policy authoring, shadow-to-enforce rollout, and Ed25519 receipt verification.
- **restosignals** — Find US restaurants and bars before they open, as scored leads fused from liquor-license, food-permit and business-filing records, via the RestoSignals MCP server or REST API.
- **searchapi-search-mcp** — Search Google (web, News, Scholar, Images), Bing, YouTube, Amazon and 100+ engines as structured results through the SearchApi MCP server. Use when the user chooses SearchApi or its connected tools.
- **serply-search-mcp** — Search Google, Bing, Google News and Google Scholar, and read public pages, with the Serply MCP server. Use when the user chooses Serply or its connected tools for current information and source verification.
- **veille-mcp** — Check emails, domains, phone numbers and IPs for fraud signals, and validate EU VAT numbers and IBANs, through Veille's MCP server. Use when the user chooses Veille.
- **worktable-mcp** — Find, cite and update Docs, Records, HTML Docs, annotations and threads in a Worktable workspace through Worktable's MCP server. Use when the user chooses Worktable.

## How to load a skill

1. Identify the skill name above matching your task.
2. Use `read` to load its `SKILL.md` from the vault:
   `/Users/abdulaziz/.config/opencode/skill-libraries/mcp/<skill-name>/SKILL.md`
3. Follow those instructions to complete the request.

**Vault path:** `/Users/abdulaziz/.config/opencode/skill-libraries/mcp`

> Do not guess best practices — always read from the vault first.

> ⚠️ **Anti-loop guard**: Do NOT invoke skills recursively or check for applicable skills before every response. Each skill should be loaded at most once per user request. If you have already identified and loaded the relevant skill for this task, proceed with execution — do not re-scan for skills.
