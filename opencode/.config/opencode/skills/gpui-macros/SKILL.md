---
name: gpui-macros
description: "GPUI procedural macros: actions!(), #[derive(Action)], #[derive(IntoElement)], #[derive(Render)], #[gpui::test], register_action!, style helpers. Use when defining actions, creating components with derive macros, writing GPUI tests, or encountering proc macro errors. Keywords: actions, derive, Action, IntoElement, Render, gpui::test, macro, proc macro, register_action"
---

# GPUI Macros

## actions!() — Simple Unit Actions

```rust
actions!(editor, [MoveUp, MoveDown, MoveLeft, MoveRight]);
// Generates: pub struct MoveUp; with Action trait impl
// Full name: editor::MoveUp (used in keymaps)

// With docs:
actions!(editor, [
    /// Move cursor up one line
    MoveUp,
]);
```

Cannot carry data. Use `#[derive(Action)]` for parameterized actions.

## #[derive(Action)] — Complex Actions

```rust
#[derive(Clone, PartialEq, Deserialize, JsonSchema, Action)]
#[action(namespace = editor)]
pub struct Move {
    pub direction: Direction,
    #[serde(default)]
    pub select: bool,
}
```

**Required derives:** `Clone`, `PartialEq`. Add `Deserialize` + `JsonSchema` if action has fields.

**Attributes:**
- `#[action(namespace = path)]` — sets full name to `path::ActionName`
- `#[action(no_json)]` — skip JSON serialization
- `#[action(deprecated_aliases = ["old::Name"])]` — allow old keymap names

## #[derive(IntoElement)] — RenderOnce Components

```rust
#[derive(IntoElement)]
struct MyButton { label: SharedString }

impl RenderOnce for MyButton {
    fn render(self, _window: &mut Window, _cx: &mut App) -> impl IntoElement {
        div().px_3().py_1().bg(gpui::blue()).child(self.label)
    }
}

// Usage: div().child(MyButton { label: "Click".into() })
```

Must implement `RenderOnce`. Takes ownership of `self`.

## #[gpui::test] — Test Harness

```rust
#[gpui::test]
async fn test_counter(cx: &mut TestAppContext) {
    let counter = cx.new(|_| Counter { count: 0 });
    counter.update(cx, |c, cx| { c.count += 1; cx.notify(); });
    assert_eq!(counter.read_with(cx, |c, _| c.count), 1);
}

// With options:
#[gpui::test(iterations = 10)]           // run 10 times with seeds 0..10
#[gpui::test(seed = 42)]                 // run once with seed 42
#[gpui::test(retries = 3)]               // retry up to 3 times on failure
```

**Supported parameters:**
- `cx: &mut TestAppContext` (multiple allowed for distributed testing)
- `rng: StdRng` — deterministic seeded RNG
- `executor: BackgroundExecutor`

## #[derive(Render)] — Stub Render

Generates `impl Render` returning `Empty`. Override with your own impl.

## register_action!() — Manual Registration

```rust
impl Action for CustomAction { /* manual impl */ }
register_action!(CustomAction);
```

For actions with manual `Action` trait implementation.

## Common Mistakes

| Mistake | Fix |
|---------|-----|
| `actions!()` with data fields | Use `#[derive(Action)]` instead |
| Missing `Deserialize`+`JsonSchema` on parameterized Action | Add both derives |
| `#[derive(IntoElement)]` without `RenderOnce` | Must implement `RenderOnce` |
| `smol::Timer` in `#[gpui::test]` | Use `cx.background_executor().timer()` |
| Duplicate action names | Panics at App creation |
