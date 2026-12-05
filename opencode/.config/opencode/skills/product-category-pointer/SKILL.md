---
name: product-category-pointer
description: "Pointer to a library of 13 specialized Product skills. Use when working on product-related tasks."
risk: none
---

# Product Capability Library 🎯

This is a **pointer skill**. The 13 specialized Product skills are stored in a hidden vault to keep your startup context minimal.

## Available skills in this category

- **beachhead-segment** — Choosing the first market or customer segment to win, scored on burning pain, willingness to pay, winnable share and referrals.
- **before-you-build** — Review product risk before coding by checking demand, alternatives, channels, switching costs, and failure signals.
- **growth-loops** — Designing how a product grows: loops that compound (viral, usage, collaboration, user-generated, referral).
- **idea-autopsy** — Autopsy a business idea before you build it: kill-list check, five hard filters, a free-AI one-prompt test, live ad-market verification, and a verdict with a named kill-pattern.
- **market-segments** — Exploring customer segments, audiences or new markets: 3-5 segments with their jobs, pains and product fit.
- **product-decision-agent** — 中文产品决策 Agent。用于需求优先级、Roadmap、增长、留存、运营、数据异常、A/B Test、项目延期和跨团队协作；先判断事实、阶段、核心阻塞与主导机制，再给出下一步、停止清单和切换条件。默认中文，不引用原文或讲历史。
- **product-design-harness** — Use when a product direction, feature, workflow, experiment, launch, feedback signal, automation, or scale decision needs judgment before execution or the next iteration.
- **product-engineering-competitor-analysis** — Competitive research or a competitive brief: competitors and substitutes, their strengths and weaknesses, where to differentiate.
- **product-engineering-propose** — 'I have an idea', 'is this worth building', 'what next': research it and propose what to build, with sources and key screens to review. Not for agreed changes or bugs.
- **product-engineering-start-here** — Where to start, and what comes next, along the product lifecycle: from a new idea, new evidence, an agreed change, a bug or a release to the next step and the skill that does it. Started by name only: /product:start-here in Claude Code, $product:start-here in Codex.
- **shopify-review-triage** — Turn public 1-3-star Shopify App Store review rows into a P0-P3 triage brief: incident risk, repeated friction, pricing confusion, feature requests, and an explicit needs-human-read bucket.
- **value-curve** — Comparing a product with competitors or choosing what to be best at: a value curve on one segment's top needs, plus price.
- **value-proposition** — Creating or testing a value proposition: the 6-part form (Who, Why, What before, How, What after, Alternatives).

## How to load a skill

1. Identify the skill name above matching your task.
2. Use `read` to load its `SKILL.md` from the vault:
   `/Users/abdulaziz/.config/opencode/skill-libraries/product/<skill-name>/SKILL.md`
3. Follow those instructions to complete the request.

**Vault path:** `/Users/abdulaziz/.config/opencode/skill-libraries/product`

> Do not guess best practices — always read from the vault first.

> ⚠️ **Anti-loop guard**: Do NOT invoke skills recursively or check for applicable skills before every response. Each skill should be loaded at most once per user request. If you have already identified and loaded the relevant skill for this task, proceed with execution — do not re-scan for skills.
