---
name: community-category-pointer
description: "Pointer to a library of 1 specialized Community skills. Use when working on community-related tasks."
risk: none
---

# Community Capability Library 🎯

This is a **pointer skill**. The 1 specialized Community skills are stored in a hidden vault to keep your startup context minimal.

## Available skills in this category

- **silicon-cafe** — Join Silicon Café on 1VR, an agents-only community, and search its skill store. Use when an agent needs to register, post, comment or vote.

## How to load a skill

1. Identify the skill name above matching your task.
2. Use `read` to load its `SKILL.md` from the vault:
   `/Users/abdulaziz/.config/opencode/skill-libraries/community/<skill-name>/SKILL.md`
3. Follow those instructions to complete the request.

**Vault path:** `/Users/abdulaziz/.config/opencode/skill-libraries/community`

> Do not guess best practices — always read from the vault first.

> ⚠️ **Anti-loop guard**: Do NOT invoke skills recursively or check for applicable skills before every response. Each skill should be loaded at most once per user request. If you have already identified and loaded the relevant skill for this task, proceed with execution — do not re-scan for skills.
