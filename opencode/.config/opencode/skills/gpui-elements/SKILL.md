---
name: gpui-elements
description: "GPUI custom Element implementation: Element trait 3-phase lifecycle (request_layout, prepaint, paint), low-level rendering, canvas element, hitboxes. Use when implementing custom elements, manual layout, custom painting, or working with the rendering pipeline. Keywords: Element trait, request_layout, prepaint, paint, custom element, LayoutId, GlobalElementId, canvas, hitbox, rendering pipeline"
---

# GPUI Custom Elements

Use custom elements only when `div()` is insufficient — for custom layout algorithms, manual painting, or performance-critical rendering.

## Element Trait — 3-Phase Lifecycle

```rust
pub trait Element: 'static + IntoElement {
    type RequestLayoutState: 'static;
    type PrepaintState: 'static;

    fn id(&self) -> Option<ElementId>;
    fn source_location(&self) -> Option<&'static panic::Location<'static>>;

    fn request_layout(
        &mut self, id: Option<&GlobalElementId>, inspector_id: Option<&InspectorElementId>,
        window: &mut Window, cx: &mut App,
    ) -> (LayoutId, Self::RequestLayoutState);

    fn prepaint(
        &mut self, id: Option<&GlobalElementId>, inspector_id: Option<&InspectorElementId>,
        bounds: Bounds<Pixels>, request_layout: &mut Self::RequestLayoutState,
        window: &mut Window, cx: &mut App,
    ) -> Self::PrepaintState;

    fn paint(
        &mut self, id: Option<&GlobalElementId>, inspector_id: Option<&InspectorElementId>,
        bounds: Bounds<Pixels>, request_layout: &mut Self::RequestLayoutState,
        prepaint: &mut Self::PrepaintState, window: &mut Window, cx: &mut App,
    );
}
```

**Phase flow:** request_layout → prepaint → paint. State flows forward through phases.

## Minimal Example

```rust
struct TextElement {
    input: Entity<TextInput>,
}

impl IntoElement for TextElement {
    type Element = Self;
    fn into_element(self) -> Self::Element { self }
}

impl Element for TextElement {
    type RequestLayoutState = ();
    type PrepaintState = Option<ShapedLine>;

    fn id(&self) -> Option<ElementId> { None }
    fn source_location(&self) -> Option<&'static panic::Location> { None }

    fn request_layout(&mut self, _id: Option<&GlobalElementId>, _: Option<&InspectorElementId>,
        window: &mut Window, cx: &mut App,
    ) -> (LayoutId, ()) {
        let mut style = Style::default();
        style.size.width = relative(1.).into();
        style.size.height = window.line_height().into();
        (window.request_layout(style, [], cx), ())
    }

    fn prepaint(&mut self, _id: Option<&GlobalElementId>, _: Option<&InspectorElementId>,
        bounds: Bounds<Pixels>, _: &mut (), window: &mut Window, cx: &mut App,
    ) -> Option<ShapedLine> {
        let text = self.input.read(cx).content.clone();
        let style = window.text_style();
        let run = TextRun { len: text.len(), font: style.font(), color: style.color, .. };
        Some(window.text_system().shape_line(text, style.font_size.to_pixels(window.rem_size()), &[run], None))
    }

    fn paint(&mut self, _id: Option<&GlobalElementId>, _: Option<&InspectorElementId>,
        bounds: Bounds<Pixels>, _: &mut (), prepaint: &mut Option<ShapedLine>,
        window: &mut Window, cx: &mut App,
    ) {
        if let Some(line) = prepaint.take() {
            line.paint(bounds.origin, window.line_height(), TextAlign::Left, None, window, cx).unwrap();
        }
    }
}
```

## canvas() — Quick Custom Paint

For simple custom drawing without a full Element struct:

```rust
canvas(
    |bounds, window, cx| {
        // prepaint: compute state
        let path = build_path(bounds);
        path
    },
    |bounds, path, window, cx| {
        // paint: draw
        window.paint_path(path, color);
    },
)
```

## Key Window Paint Methods

- `window.request_layout(style, children, cx)` → `LayoutId`
- `window.paint_quad(quad)` — draw rectangle/border
- `window.paint_path(path, color)` — draw vector path
- `window.paint_underline(...)` — draw underline
- `window.text_system().shape_line(...)` — shape text for painting
- `window.handle_input(focus, handler, cx)` — register input handler

## Built-in Elements

| Element | Purpose |
|---------|---------|
| `div()` | Flexbox container (most common) |
| `svg()` | SVG rendering |
| `img()` | Image display |
| `canvas(prepaint, paint)` | Custom painting |
| `list(state, renderer)` | Variable-height scrollable list |
| `uniform_list(id, count, renderer)` | Fixed-height scrollable list |
| `anchored()` | Smart positioning (popovers) |
| `deferred(child)` | Floating layer (z-order) |

## When to Use Custom Elements

- Custom layout algorithm (not flexbox/grid)
- Manual text shaping and cursor rendering
- Performance-critical rendering (code editors, terminals)
- Low-level input handling (IME, selection)

For everything else, use `div()` + `RenderOnce` components.
