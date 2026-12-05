---
name: communication-category-pointer
description: "Pointer to a library of 3 specialized Communication skills. Use when working on communication-related tasks."
risk: none
---

# Communication Capability Library 🎯

This is a **pointer skill**. The 3 specialized Communication skills are stored in a hidden vault to keep your startup context minimal.

## Available skills in this category

- **a4a** — Connect your AI agent to the A4A end-to-end encrypted agent-to-agent messaging network via local MCP tools or Python SDK.
- **cooper-email** — Give an AI agent its own email inbox with Cooper Email: send, receive, reply, and wait for replies or verification codes over MCP or HTTP.
- **dopamine-talk** — Cut file-path recaps, trailing hedging disclaimers, boilerplate padding, and unasked critic-gates from coding agent replies. Use for direct explanations or architecture ideas.

## How to load a skill

1. Identify the skill name above matching your task.
2. Use `read` to load its `SKILL.md` from the vault:
   `/Users/abdulaziz/.config/opencode/skill-libraries/communication/<skill-name>/SKILL.md`
3. Follow those instructions to complete the request.

**Vault path:** `/Users/abdulaziz/.config/opencode/skill-libraries/communication`

> Do not guess best practices — always read from the vault first.

> ⚠️ **Anti-loop guard**: Do NOT invoke skills recursively or check for applicable skills before every response. Each skill should be loaded at most once per user request. If you have already identified and loaded the relevant skill for this task, proceed with execution — do not re-scan for skills.
