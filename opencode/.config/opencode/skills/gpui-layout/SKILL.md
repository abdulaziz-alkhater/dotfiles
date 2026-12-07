---
name: gpui-layout
description: "GPUI layout and styling: div(), Styled trait, Tailwind-like CSS API, flexbox, grid, colors, typography, borders, shadows. Use when building UI layout, styling elements, or working with div/flex/grid. Keywords: div, flex, bg, border, padding, margin, shadow, rounded, styled, text_color, size, gap, justify, items_center, tailwind, layout, style, color, typography, grid"
---

# GPUI Layout & Styling

GPUI uses Taffy (web-standard flexbox/grid) for layout and Tailwind-like builder methods for styling.

## div() — Base Element

```rust
div()
    .flex()                    // display: flex
    .flex_col()                // flex-direction: column
    .gap_3()                   // gap: 0.75rem
    .bg(rgb(0x505050))         // background
    .size(px(500.0))           // width + height
    .justify_center()          // justify-content: center
    .items_center()            // align-items: center
    .shadow_lg()               // box-shadow
    .border_1()                // border-width: 1px
    .border_color(rgb(0x0000ff))
    .text_xl()                 // font-size
    .text_color(rgb(0xffffff))
    .child("Hello World")
```

## Display

`.flex()` `.flex_col()` `.flex_row()` `.grid()` `.block()` `.hidden()`

## Sizing

`.w(px(100.))` `.h(px(50.))` `.size(px(100.))` `.size_full()` `.w_full()` `.h_full()`
`.min_w(px(50.))` `.max_w(px(200.))` `.flex_1()` `.flex_grow()` `.flex_shrink_0()`
`.size_8()` (= 2rem) `.w_1_2()` (= 50%)

## Spacing

**Padding:** `.p(px(8.))` `.px_2()` `.py_4()` `.pt_1()` `.pb_2()` `.pl_3()` `.pr_4()`
**Margin:** `.m(px(8.))` `.mx_2()` `.my_4()` `.mt_1()` `.mb_2()` `.ml_3()` `.mr_4()`
**Gap:** `.gap(px(8.))` `.gap_2()` `.gap_3()`

## Flexbox Alignment

**justify-content:** `.justify_start()` `.justify_center()` `.justify_end()` `.justify_between()` `.justify_around()`
**align-items:** `.items_start()` `.items_center()` `.items_end()` `.items_stretch()`
**align-self:** `.self_start()` `.self_center()` `.self_end()`

## Grid

```rust
div()
    .grid()
    .grid_cols(vec![px(100.).into(), fr(1.)])
    .grid_rows(vec![px(40.).into(), fr(1.)])
    .child(div().col_start(1).row_start(1).child("A"))
```

## Colors

**Constructors:** `rgb(0xff0000)` `rgba(0xff000080)` `hsla(0.0, 1.0, 0.5, 1.0)` `opaque_grey(0.5, 1.0)`
**Named:** `gpui::red()` `gpui::blue()` `gpui::green()` `gpui::yellow()` `gpui::black()` `gpui::white()`
**Modify:** `color.opacity(0.5)`

## Typography

`.text_xs()` `.text_sm()` `.text_base()` `.text_lg()` `.text_xl()` `.text_2xl()`
`.text_color(color)` `.font_weight(FontWeight::BOLD)` `.font_family("Mono")`
`.line_height(px(24.))` `.text_ellipsis()` `.whitespace_nowrap()`

## Borders & Rounded

`.border_1()` `.border_2()` `.border_t_1()` `.border_b_1()`
`.border_color(color)` `.border_dashed()`
`.rounded_sm()` `.rounded_md()` `.rounded_lg()` `.rounded_full()`

## Shadows

`.shadow_sm()` `.shadow()` `.shadow_md()` `.shadow_lg()` `.shadow_xl()`

## Overflow & Scroll

`.overflow_hidden()` `.overflow_x_scroll()` `.overflow_y_scroll()`

## Position

`.relative()` `.absolute()` `.top(px(10.))` `.left(px(10.))`

## Conditional Styling

```rust
div()
    .when(condition, |this| this.bg(gpui::red()))
    .when_some(option_val, |this, val| this.child(val))
```

## Hover & Active

```rust
div()
    .id("my-btn")  // required for stateful interactions
    .hover(|style| style.bg(gpui::blue()).cursor_pointer())
    .active(|style| style.opacity(0.8))
```

## Children

```rust
div()
    .child("text")                           // single child
    .child(other_div)                        // element child
    .child(self.view_entity.clone())         // view child
    .children(items.iter().map(|i| div().child(i.name.clone())))  // multiple
```

## SharedString

Use `SharedString` for text to avoid copying: `"literal".into()` or `SharedString::from(arc_str)`.
