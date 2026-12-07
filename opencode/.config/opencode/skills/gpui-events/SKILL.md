---
name: gpui-events
description: "GPUI event handling: mouse events, keyboard events, Action system, focus management, key bindings, cx.listener(). Use when handling clicks, key presses, defining actions, managing focus, or binding keyboard shortcuts. Keywords: click, mouse, key, action, on_action, on_click, on_mouse_down, listener, focus, FocusHandle, Focusable, key_context, KeyBinding, bind_keys, event, shortcut, input"
---

# GPUI Events & Actions

## Mouse Events

```rust
div()
    .on_mouse_down(MouseButton::Left, cx.listener(|this, event: &MouseDownEvent, window, cx| {
        // event.position, event.modifiers
    }))
    .on_mouse_up(MouseButton::Left, cx.listener(Self::on_mouse_up))
    .on_mouse_up_out(MouseButton::Left, cx.listener(Self::on_mouse_up))
    .on_mouse_move(cx.listener(Self::on_mouse_move))
    .on_mouse_down_out(cx.listener(|this, _, _, cx| {
        // clicked outside this element
    }))
    .on_scroll_wheel(cx.listener(|this, event: &ScrollWheelEvent, window, cx| { ... }))
```

## Click Events

```rust
div()
    .id("my-button")  // required for click
    .on_click(cx.listener(|this, event: &ClickEvent, window, cx| {
        // event.down.position, event.up.position
    }))
```

## cx.listener()

Binds a closure to the current entity, providing `&mut Self` and `Context<Self>`:

```rust
// Method reference:
.on_click(cx.listener(Self::handle_click))

// Where:
fn handle_click(&mut self, event: &ClickEvent, window: &mut Window, cx: &mut Context<Self>) { ... }

// Inline:
.on_click(cx.listener(|this, _event, _window, cx| {
    this.clicked = true;
    cx.notify();
}))
```

## Action System

### Define Actions

```rust
actions!(my_app, [Save, Quit, ToggleSidebar]);
```

### Bind Keys

```rust
cx.bind_keys([
    KeyBinding::new("cmd-s", Save, None),
    KeyBinding::new("cmd-q", Quit, None),
    KeyBinding::new("cmd-b", ToggleSidebar, Some("Editor")), // context-specific
]);
```

### Handle Actions

```rust
impl Render for MyView {
    fn render(&mut self, _window: &mut Window, cx: &mut Context<Self>) -> impl IntoElement {
        div()
            .key_context("Editor")  // required for context-specific bindings
            .on_action(cx.listener(Self::save))
            .on_action(cx.listener(Self::quit))
            .child(...)
    }
}

fn save(&mut self, _: &Save, _window: &mut Window, cx: &mut Context<Self>) { ... }
```

### Global Actions

```rust
cx.on_action(|_: &Quit, cx| cx.quit());
```

## Focus Management

### Focusable Trait

```rust
struct MyInput { focus_handle: FocusHandle }

impl Focusable for MyInput {
    fn focus_handle(&self, _: &App) -> FocusHandle {
        self.focus_handle.clone()
    }
}

// Create in constructor:
cx.new(|cx| MyInput { focus_handle: cx.focus_handle() })
```

### Track Focus in UI

```rust
div()
    .track_focus(&self.focus_handle(cx))
    .key_context("TextInput")
    .on_action(cx.listener(Self::handle_action))
    .child(...)
```

### Set Focus

```rust
window.focus(&entity.focus_handle(cx), cx);

// Check focus:
focus_handle.is_focused(window)
```

## Key Context

Key bindings dispatch to the focused element's key context chain (bottom-up):

```rust
div()
    .key_context("Workspace")
    .child(
        div()
            .key_context("Editor")  // "Editor" context, falls through to "Workspace"
            .on_action(cx.listener(Self::handle))
    )
```

## Action Handler Signature

All action handlers follow this pattern:

```rust
fn handler_name(&mut self, action: &ActionType, window: &mut Window, cx: &mut Context<Self>)
```

## Common Mistakes

| Mistake | Fix |
|---------|-----|
| Missing `.id()` for click/hover | Stateful interactions require an element id |
| Action not firing | Check: key_context set, binding registered, element focused |
| Using closure directly instead of `cx.listener()` | `cx.listener()` provides entity access |
| Forgetting `track_focus()` | Focus-based actions won't dispatch |
