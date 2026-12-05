---
name: skill discovery-category-pointer
description: "Pointer to a library of 1 specialized Skill Discovery skills. Use when working on skill discovery-related tasks."
risk: none
---

# Skill Discovery Capability Library 🎯

This is a **pointer skill**. The 1 specialized Skill Discovery skills are stored in a hidden vault to keep your startup context minimal.

## Available skills in this category

- **selector** — Select a specialized 100seotools skill from a plain-language SEO or project-documentation request. Use when the user needs help choosing the appropriate workflow.

## How to load a skill

1. Identify the skill name above matching your task.
2. Use `read` to load its `SKILL.md` from the vault:
   `/Users/abdulaziz/.config/opencode/skill-libraries/skill discovery/<skill-name>/SKILL.md`
3. Follow those instructions to complete the request.

**Vault path:** `/Users/abdulaziz/.config/opencode/skill-libraries/skill discovery`

> Do not guess best practices — always read from the vault first.

> ⚠️ **Anti-loop guard**: Do NOT invoke skills recursively or check for applicable skills before every response. Each skill should be loaded at most once per user request. If you have already identified and loaded the relevant skill for this task, proceed with execution — do not re-scan for skills.
