---
name: gpui-patterns
description: "GPUI common UI patterns: popover/dropdown, drag-and-drop, animation, scrollable lists, tooltips. Use when building popovers, drag-drop interactions, animations, scrollable lists, or floating overlays. Keywords: popover, drag, drop, animation, list, uniform_list, scroll, tooltip, anchored, deferred, AnimationExt, overlay, dropdown, modal, floating"
---

# GPUI UI Patterns

## Popover / Dropdown

Use `deferred` (floating layer) + `anchored` (smart positioning):

```rust
impl Render for PopoverExample {
    fn render(&mut self, _window: &mut Window, cx: &mut Context<Self>) -> impl IntoElement {
        div().child(
            div()
                .id("trigger")
                .child("Open Menu")
                .on_click(cx.listener(|this, _, _, cx| {
                    this.open = !this.open;
                    cx.notify();
                }))
                .when(self.open, |this| {
                    this.child(
                        deferred(
                            anchored()
                                .anchor(Corner::TopLeft)
                                .snap_to_window_with_margin(px(8.))
                                .child(
                                    div()
                                        .p_2().rounded_md().shadow_lg().bg(gpui::white())
                                        .border_1().border_color(gpui::black().opacity(0.1))
                                        .child("Menu content")
                                        .on_mouse_down_out(cx.listener(|this, _, _, cx| {
                                            this.open = false;
                                            cx.notify();
                                        }))
                                )
                        ).priority(1)
                    )
                })
        )
    }
}
```

**Key:** `deferred()` renders above siblings, `anchored()` prevents overflow, `on_mouse_down_out` dismisses.

## Drag and Drop

```rust
// Drag source
div()
    .on_drag(DragItem { index: 0 }, |item: &DragItem, position, _, cx| {
        // Return an Entity that renders the drag preview
        cx.new(|_| DragPreview { label: item.label.clone(), position })
    })

// Drop target
div()
    .on_drop(cx.listener(|this, item: &DragItem, _, cx| {
        this.handle_drop(item);
        cx.notify();
    }))

// Track drag-over
div()
    .on_drag_move::<DragItem>(cx.listener(|this, event: &DragMoveEvent<DragItem>, _, cx| {
        this.drag_over_position = Some(event.event.position);
        cx.notify();
    }))
```

**DragItem** must be `'static`. The drag preview is an `Entity` implementing `Render`.

## Animation

```rust
use gpui::{Animation, AnimationExt, Transformation, percentage, ease_in_out, bounce};
use std::time::Duration;

svg()
    .size_8()
    .path("icons/spinner.svg")
    .with_animation(
        "spinner",
        Animation::new(Duration::from_secs(1)).repeat(),
        |svg, progress| {
            svg.with_transformation(Transformation::rotate(percentage(progress)))
        },
    )
```

**Animation builders:**
- `Animation::new(duration)` — one-shot
- `.repeat()` — loop infinitely
- `.with_easing(fn)` — custom easing: `ease_in_out`, `bounce`, `elastic`
- Compose: `.with_easing(|t| ease_in_out(bounce(t)))`

**Animator closure** receives progress `0.0..1.0`, returns modified element.

## Scrollable Lists

### uniform_list (fixed-height items, optimized)

```rust
uniform_list("items", self.items.len(), {
    let items = self.items.clone();
    move |range, _window, _cx| {
        range.map(|ix| {
            div().h(px(32.)).child(items[ix].name.clone()).into_any_element()
        }).collect()
    }
})
```

### list (variable-height items)

```rust
list(list_state, |ix, window, cx| {
    div().child(format!("Item {ix}")).into_any_element()
})
```

### Manual scroll

```rust
div()
    .id("scroll-container")
    .overflow_y_scroll()
    .children(self.items.iter().map(|item| div().child(item.name.clone())))
```

## Tooltip

```rust
div()
    .id("btn")
    .tooltip(|_window, _cx| Tooltip::text("Click to save"))
    .child("Save")
```

## Conditional Rendering

```rust
div()
    .when(self.loading, |this| this.child("Loading..."))
    .when(!self.loading, |this| this.child(content))
    .when_some(self.error.as_ref(), |this, err| {
        this.child(div().text_color(gpui::red()).child(err.clone()))
    })
```

## Pattern Combinations

- **Modal dialog:** `deferred(anchored()).priority(2)` + backdrop div + `on_mouse_down_out`
- **Context menu:** Same as popover, trigger on right-click (`on_mouse_down` with `MouseButton::Right`)
- **Sortable list:** `uniform_list` + `on_drag`/`on_drop` per item
- **Infinite scroll:** `uniform_list` + observe scroll position + load more data
