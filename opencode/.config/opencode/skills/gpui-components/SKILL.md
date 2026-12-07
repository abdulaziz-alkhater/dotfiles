---
name: gpui-components
description: "GPUI reusable component patterns: RenderOnce, IntoElement, ParentElement, Styled, component composition. Use when building reusable UI components, understanding Render vs RenderOnce, or composing element trees. Keywords: RenderOnce, IntoElement, component, ParentElement, Styled, reusable, composition, Render, view, derive"
---

# GPUI Components

## Render vs RenderOnce

| | Render | RenderOnce |
|--|--------|------------|
| Self | `&mut self` (borrowed) | `self` (consumed) |
| Context | `Context<Self>` | `App` |
| Backed by | `Entity<T>` (persistent state) | Struct (ephemeral data) |
| Use for | Views with state, observers, events | Stateless UI components |
| Re-renders | On `cx.notify()` | Every frame (rebuilt from parent) |

## RenderOnce Component Pattern

```rust
#[derive(IntoElement)]
struct Button {
    label: SharedString,
    variant: ButtonVariant,
    on_click: Option<Box<dyn Fn(&ClickEvent, &mut Window, &mut App) + 'static>>,
}

impl Button {
    fn new(label: impl Into<SharedString>) -> Self {
        Self { label: label.into(), variant: ButtonVariant::Primary, on_click: None }
    }

    fn variant(mut self, variant: ButtonVariant) -> Self {
        self.variant = variant;
        self
    }

    fn on_click(mut self, handler: impl Fn(&ClickEvent, &mut Window, &mut App) + 'static) -> Self {
        self.on_click = Some(Box::new(handler));
        self
    }
}

impl RenderOnce for Button {
    fn render(self, _window: &mut Window, _cx: &mut App) -> impl IntoElement {
        let bg = match self.variant {
            ButtonVariant::Primary => gpui::blue(),
            ButtonVariant::Secondary => gpui::white(),
        };
        let element = div()
            .id("btn")
            .px_3().py_1()
            .bg(bg)
            .rounded_md()
            .cursor_pointer()
            .hover(|s| s.opacity(0.8))
            .child(self.label);

        if let Some(handler) = self.on_click {
            element.on_click(move |event, window, cx| handler(event, window, cx))
        } else {
            element
        }
    }
}
```

## Usage in Parent View

```rust
impl Render for MyView {
    fn render(&mut self, _window: &mut Window, cx: &mut Context<Self>) -> impl IntoElement {
        div()
            .flex().gap_2()
            .child(Button::new("Save").on_click(cx.listener(|this, _, _, cx| {
                this.save(cx);
            })))
            .child(Button::new("Cancel").variant(ButtonVariant::Secondary))
    }
}
```

## Component with Children (ParentElement)

```rust
#[derive(IntoElement)]
struct Card {
    children: SmallVec<[AnyElement; 2]>,
}

impl Card {
    fn new() -> Self { Self { children: SmallVec::new() } }
}

impl ParentElement for Card {
    fn extend(&mut self, elements: impl IntoIterator<Item = AnyElement>) {
        self.children.extend(elements);
    }
}

impl RenderOnce for Card {
    fn render(self, _window: &mut Window, _cx: &mut App) -> impl IntoElement {
        div().p_4().rounded_lg().shadow_md().bg(gpui::white()).children(self.children)
    }
}

// Usage:
Card::new().child("Title").child(div().child("Content"))
```

## View (Entity + Render) as Component

```rust
// Embed a view entity as a child — it manages its own state
div().child(self.editor_entity.clone())
```

## Conditional Rendering

```rust
div()
    .when(self.is_visible, |this| this.child(content))
    .when_some(self.selected_item.as_ref(), |this, item| {
        this.child(format!("Selected: {}", item.name))
    })
```

## Builder Pattern Conventions

- Constructor: `ClassName::new(required_args)`
- Optional config: `fn method(mut self, val) -> Self` (chainable)
- Event handlers: `fn on_event(mut self, handler) -> Self`
- Use `SharedString` for text props, not `String`
