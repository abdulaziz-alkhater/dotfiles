---
name: gpui-async
description: "GPUI async and concurrency: spawn, Task, background_spawn, AsyncApp, AsyncWindowContext, gpui_tokio integration. Use when working with async operations, background tasks, or integrating with Tokio. Keywords: spawn, Task, async, await, background_spawn, AsyncApp, AsyncWindowContext, detach, detach_and_log_err, gpui_tokio, Tokio, foreground, background, executor, concurrent"
---

# GPUI Async & Concurrency

All UI runs on a single foreground thread. Async work uses GPUI's built-in executor.

## Foreground Spawn (from Context<T>)

```rust
// Inside entity update — provides WeakEntity<Self> + AsyncApp
cx.spawn(async move |this: WeakEntity<Self>, cx: &mut AsyncApp| {
    let data = cx.background_spawn(async { fetch_data().await }).await;
    this.update(cx, |this, cx| {
        this.data = data;
        cx.notify();
    })?;
    anyhow::Ok(())
}).detach_and_log_err(cx);
```

## Background Spawn

```rust
// From any context — runs on thread pool
let task = cx.background_spawn(async {
    expensive_io().await  // must be Send + 'static
});
let result = task.await;
```

## Task Lifecycle

```rust
let task: Task<R> = cx.spawn(...);

task.await;                      // await result
task.detach();                   // fire-and-forget
task.detach_and_log_err(cx);     // fire-and-forget, log errors
// Store in field to cancel on drop
self._task = Some(task);
```

Dropping a Task cancels it. Always detach, await, or store.

## AsyncApp — Cross-Await Context

```rust
cx.spawn(async move |cx: &mut AsyncApp| {
    // Read entity
    let val = cx.read_entity(&handle, |entity, app| entity.value);

    // Update entity (returns Result — entity may be dropped)
    cx.update_entity(&handle, |entity, cx| {
        entity.value = new_val;
        cx.notify();
    })?;

    // Update app state
    cx.update(|app| { ... });
});
```

## AsyncWindowContext — Window + App

```rust
cx.spawn_in(window, async move |this, cx: &mut AsyncWindowContext| {
    cx.update(|window, app| {
        // access both window and app
    })?;

    cx.on_next_frame(|window, app| {
        // schedule work for next frame
    });
});
```

## Variable Shadowing Pattern

Clone handles before moving into async:

```rust
cx.spawn({
    let handle = handle.clone();
    async move |cx| {
        handle.update(cx, |entity, cx| { ... })?;
        Ok(())
    }
})
```

## Tokio Integration (gpui_tokio)

```rust
// Initialize once at startup
gpui_tokio::init(cx);

// Spawn Tokio tasks
let task = gpui_tokio::Tokio::spawn(cx, async {
    tokio::fs::read("file.txt").await
});
```

## What Can Cross Await Points

| Type | Can cross? | Notes |
|------|:----------:|-------|
| `AsyncApp` | Yes | Clone, Weak reference |
| `AsyncWindowContext` | Yes | Clone |
| `WeakEntity<T>` | Yes | Use `.downgrade()` |
| `Arc<T>` | Yes | Thread-safe |
| `Entity<T>` (strong) | Avoid | Prevents drop; use WeakEntity |
| `&mut T` | No | Use `.update()` instead |
| Non-Send types | No | Background tasks require Send |

## Common Mistakes

| Mistake | Fix |
|---------|-----|
| Dropping Task silently | `.detach()`, `.await`, or store in field |
| Strong Entity in async | `.downgrade()` to WeakEntity |
| Blocking foreground thread | Use `background_spawn` for IO/compute |
| `let _ = task` | Never silently discard — use `.detach()` |
| Not handling Result from `update()` | WeakEntity update returns Result — use `?` |
