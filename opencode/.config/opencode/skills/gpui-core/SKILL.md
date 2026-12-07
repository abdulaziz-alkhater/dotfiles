---
name: gpui-core
description: "GPUI core state management: Entity, Context, Window, App lifecycle, observe/subscribe/emit, globals. Use when working with Entity, Context, App, WeakEntity, notify, observe, subscribe, emit, EventEmitter, open_window, gpui_platform, application(). Keywords: entity, context, state, notify, observe, subscribe, emit, window, app, global"
---

# GPUI Core: State Management & App Lifecycle

## App Entry Point

```rust
use gpui_platform::application;
use gpui::{App, WindowOptions, WindowBounds, Bounds, size, px};

fn main() {
    application().run(|cx: &mut App| {
        let bounds = Bounds::centered(None, size(px(800.), px(600.)), cx);
        cx.open_window(
            WindowOptions {
                window_bounds: Some(WindowBounds::Windowed(bounds)),
                ..Default::default()
            },
            |_window, cx| cx.new(|_cx| MyView::new()),
        ).unwrap();
        cx.activate(true);
    });
}
```

## Entity<T>

All state is owned by `App`. `Entity<T>` is a reference-counted handle.

```rust
let counter: Entity<Counter> = cx.new(|_cx| Counter { count: 0 });

// Read
let val = counter.read(cx).count;
counter.read_with(cx, |counter, cx| counter.count);

// Update
counter.update(cx, |counter, cx| {
    counter.count += 1;
    cx.notify();
});

// Weak (avoids retain cycles, required for async)
let weak: WeakEntity<Counter> = counter.downgrade();
weak.update(cx, |counter, cx| { ... })?; // returns Result
```

## Context Types

| Type | From | Provides |
|------|------|----------|
| `App` | `application().run(\|cx\| ...)` | Global state, entity CRUD |
| `Context<T>` | `entity.update(cx, \|this, cx\| ...)` | Derefs to App + notify, emit, observe, subscribe, spawn |
| `Window` | Separate parameter before cx | Focus, actions, drawing, input |
| `AsyncApp` | `cx.to_async()` or `cx.spawn(...)` | Holds across await points |

## Observe & Notify

```rust
cx.observe(&other_entity, |this, observed, cx| {
    this.value = observed.read(cx).value;
}).detach();

cx.notify(); // trigger observers + re-render
```

## Subscribe & Emit

```rust
struct CounterChanged { delta: i32 }
impl EventEmitter<CounterChanged> for Counter {}

cx.emit(CounterChanged { delta: 1 });

cx.subscribe(&counter, |this, _emitter, event: &CounterChanged, cx| {
    this.total += event.delta;
}).detach();
```

## Globals

```rust
impl Global for AppSettings {}
cx.set_global(AppSettings { theme: "dark".into() });
cx.global::<AppSettings>().theme;
cx.update_global::<AppSettings, _>(|settings, cx| { ... });
```

## Window

Passed as separate parameter before `cx`:

```rust
impl Render for MyView {
    fn render(&mut self, window: &mut Window, cx: &mut Context<Self>) -> impl IntoElement {
        div().child("hello")
    }
}
```

## Common Mistakes

| Mistake | Fix |
|---------|-----|
| Nested `entity.update()` on same entity | Causes panic. Never re-enter. |
| Using outer `cx` inside update closure | Use inner `cx` parameter |
| Forgetting `cx.notify()` | UI won't re-render |
| Strong `Entity<T>` cycles | Use `WeakEntity<T>` for back-refs |
| Dropping `Subscription` immediately | `.detach()` or store in `Vec<Subscription>` |

See [references/ecosystem.md](references/ecosystem.md) for crate details.
