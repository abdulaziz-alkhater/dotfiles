# GPUI Crate Ecosystem

## User-Facing Crates

### gpui (core)
The main framework crate. Provides Entity, Render, Element, Styled, all event types, geometry, colors, text system, and window management. Almost everything is re-exported from this crate.

**Key re-exports:** `App`, `Context<T>`, `Entity<T>`, `Window`, `Render`, `RenderOnce`, `IntoElement`, `Element`, `Styled`, `ParentElement`, `EventEmitter`, `Global`, `SharedString`, `actions!`, all style/color/geometry types.

### gpui_platform (entry point)
Platform abstraction layer. Provides the application entry point.

```rust
use gpui_platform::application;

fn main() {
    application().run(|cx: &mut App| {
        // cx is the root App context
    });
}
```

**Key exports:**
- `application()` → starts GUI application
- `headless()` → starts without window (for testing/CLI hybrid)
- `background_executor()` → get executor without full app

### gpui_macros (proc macros)
Procedural macros re-exported through `gpui`. Usually not imported directly.

- `actions!(namespace, [Action1, Action2])` — define unit actions
- `#[derive(Action)]` — derive Action for structs with data
- `#[derive(IntoElement)]` — make RenderOnce usable as element
- `#[derive(Render)]` — stub Render impl (usually override manually)
- `#[gpui::test]` — test harness with TestAppContext
- `#[derive(AppContext)]` / `#[derive(VisualContext)]` — custom context types

### gpui_tokio (optional)
Bridges GPUI's executor with Tokio runtime for crates requiring Tokio (reqwest, sqlx, tonic, etc).

```rust
// Initialize once at app startup
gpui_tokio::init(cx);

// Spawn Tokio-compatible tasks
let task = gpui_tokio::Tokio::spawn(cx, async {
    reqwest::get("https://api.example.com").await?.text().await
});
```

Cancellation: dropping the GPUI Task also cancels the Tokio task.

### gpui_util (internal utilities)
Low-level utilities. Rarely used directly.
- `ArcCow<'a, T>` — either borrowed or Arc-owned string
- `debug_panic!()` — panic in debug, log in release
- `measure()` — timing utility

## Internal Platform Crates (not user-facing)

| Crate | Platform | Renderer |
|-------|----------|----------|
| `gpui_macos` | macOS | Metal |
| `gpui_linux` | Linux | wgpu (X11/Wayland) |
| `gpui_windows` | Windows | DirectX via wgpu |
| `gpui_web` | Browser (WASM) | wgpu/WebGPU |
| `gpui_wgpu` | Shared | wgpu rendering backend |

These are selected automatically by `gpui_platform` based on target. Application code never imports them directly.

## Typical Cargo.toml

```toml
[package]
name = "my-gpui-app"
edition = "2024"

[dependencies]
gpui = { path = "path/to/crates/gpui" }
gpui_platform = { path = "path/to/crates/gpui_platform" }

# Only if you need Tokio ecosystem (reqwest, sqlx, etc):
gpui_tokio = { path = "path/to/crates/gpui_tokio" }

# Common companions:
anyhow = "1"
serde = { version = "1", features = ["derive"] }
schemars = "0.8"
```

## Minimal Application Template

```rust
use gpui::{App, Bounds, Context, Window, WindowBounds, WindowOptions, div, prelude::*, px, rgb, size};
use gpui_platform::application;

struct MyApp;

impl Render for MyApp {
    fn render(&mut self, _window: &mut Window, _cx: &mut Context<Self>) -> impl IntoElement {
        div()
            .size_full()
            .flex()
            .justify_center()
            .items_center()
            .bg(rgb(0xffffff))
            .child("Hello GPUI!")
    }
}

fn main() {
    application().run(|cx: &mut App| {
        let bounds = Bounds::centered(None, size(px(800.), px(600.)), cx);
        cx.open_window(
            WindowOptions {
                window_bounds: Some(WindowBounds::Windowed(bounds)),
                ..Default::default()
            },
            |_, cx| cx.new(|_| MyApp),
        ).unwrap();
        cx.activate(true);
    });
}
```
