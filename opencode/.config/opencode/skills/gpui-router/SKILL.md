---
name: gpui-router
description: "Route GPUI framework questions to the correct skill. Triggers on any GPUI-related query. Keywords: gpui, zed ui, Entity, Context, Window, div, flex, bg, on_click, action, spawn, Task, Element, Render, RenderOnce, test, animation, drag, popover, list, GPUI framework, UI development"
---

# GPUI Skill Router

Route queries to the appropriate GPUI skill based on keywords.

## Routing Table

| Keywords | Skill |
|----------|-------|
| Entity, Context, App, notify, observe, subscribe, emit, WeakEntity, open_window, application(), Global | gpui-core |
| actions!, derive(Action), derive(IntoElement), derive(Render), #[gpui::test], register_action, macro | gpui-macros |
| div, flex, bg, border, padding, margin, shadow, rounded, Styled, text_color, size, gap, justify, items_center | gpui-layout |
| click, mouse, key, action, on_action, on_click, listener, focus, FocusHandle, Focusable, key_context, KeyBinding | gpui-events |
| spawn, Task, async, await, background_spawn, AsyncApp, AsyncWindowContext, detach, gpui_tokio, Tokio | gpui-async |
| Element trait, request_layout, prepaint, paint, custom element, LayoutId, canvas | gpui-elements |
| RenderOnce, IntoElement, component, ParentElement, reusable | gpui-components |
| popover, drag, drop, animation, list, uniform_list, scroll, tooltip, anchored, deferred | gpui-patterns |
| test, TestAppContext, VisualTestContext, run_until_parked, simulate, dispatch_action | gpui-testing |

## Multi-Skill Loading

Load multiple skills when query spans domains:

- Draggable list → gpui-patterns + gpui-events
- Async data then update view → gpui-async + gpui-core
- Custom input element → gpui-elements + gpui-events
- Reusable animated button → gpui-components + gpui-patterns
- Test drag-drop → gpui-testing + gpui-patterns
- Action keybinding → gpui-events + gpui-macros

## Crate Ecosystem

| Crate | Role | User-facing |
|-------|------|:-----------:|
| `gpui` | Core framework | Yes |
| `gpui_platform` | Platform entry: `application().run()` | Yes |
| `gpui_macros` | Proc macros: `actions!()`, derives | Yes |
| `gpui_tokio` | Optional Tokio integration | Yes |
| `gpui_util` | Utilities (ArcCow) | Partial |
| `gpui_macos/linux/windows/web/wgpu` | Platform backends | No |

## Cargo.toml Template

```toml
[dependencies]
gpui = { path = "../crates/gpui" }
gpui_platform = { path = "../crates/gpui_platform" }
# Optional:
gpui_tokio = { path = "../crates/gpui_tokio" }
```
