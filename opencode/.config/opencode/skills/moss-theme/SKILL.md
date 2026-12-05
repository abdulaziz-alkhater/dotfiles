---
name: moss-theme
description: Apply the user's custom "Moss" color theme (Evergreen background, earth-tone accents) to any application, tool, or system config — terminals, editors, shells, window managers, status bars, TUIs, web/CSS. Use whenever the user asks to theme, color, or restyle an app to match their custom palette / Moss theme / Evergreen theme.
---

# Moss Theme

The user's custom theme. Dark Evergreen background with warm earth-tone
accents. Canonical implementations: `~/nixos/lazyvim/colors/moss.lua`
(Neovim) and `~/nixos/home/dotfiles/kitty/moss.conf` (kitty terminal).
Consult those files first when porting — they are the source of truth.

## Core palette

| Name             | Hex       | Role                                   |
| ---------------- | --------- | -------------------------------------- |
| Evergreen        | `#0e2009` | Background                             |
| Sand Dune        | `#e6e1c5` | Foreground / primary text              |
| Dusty Olive      | `#727359` | Muted: comments, line numbers, borders |
| Dry Sage         | `#d4cb92` | Strings, bright-green accent           |
| Air Force Blue   | `#598392` | Functions (ANSI blue), info            |
| Bitter Chocolate | `#754043` | ANSI dark red (terminal only)          |
| Brick Ember      | `#F1502F` | Red accent: errors, exceptions, PreProc |
| Golden Earth     | `#8b6220` | ANSI dark yellow (terminal only)       |
| Grape Soda       | `#824c71` | ANSI dark magenta (terminal only)      |
| Dusty Taupe      | `#ae9184` | Cursor, types, delimiters, ANSI cyan   |

## Derived colors (brightened / darkened for contrast)

These exist because several core palette colors fail the 4.5:1 contrast
floor against the Evergreen background. Use the derived brights for any
text-on-background usage.

| Name       | Hex       | Use for                                    |
| ---------- | --------- | ------------------------------------------ |
| bg_dark    | `#0a1606` | Floats, popups, inactive panes             |
| bg_sel     | `#1d3a13` | Selection, cursor line, active tab         |
| br_gray    | `#4a4b3a` | ANSI bright black                          |
| br_red     | `#F1502F` | Same as Brick Ember — passes AA (4.82:1)   |
| br_yellow  | `#c98f2e` | Numbers, constants, warnings (6.06:1)      |
| br_blue    | `#7fa3b2` | Functions in syntax, info accents (6.33:1) |
| br_magenta | `#b07a9d` | Keywords, statements, special (4.98:1)     |
| br_tan     | `#d9c6b8` | Bright cyan / light taupe accent           |
| fg_bright  | `#f2efdd` | Selected/active text (ANSI bright white)   |

Subtle background blends for diagnostics/diff (palette color ~15% over bg):
error `#2e100d`, warn `#2a2008`, info `#12262e`, hint `#14241c`,
add `#1c2c0e`, change `#142528`, delete `#30100b`, diff-text `#1d3f4a`.

## Semantic mapping (syntax highlighting)

- Comments: Dusty Olive, italic
- Strings / characters: Dry Sage
- Numbers, booleans, constants: br_yellow
- Functions: br_blue (builtin: Air Force Blue)
- Keywords / statements / control flow: br_magenta
- Operators: Dry Sage
- Types, constructors, modules: Dusty Taupe
- Properties / member variables: Air Force Blue
- Errors / exceptions: br_red
- Warnings: br_yellow; Info: br_blue; Hint: Air Force Blue
- Git: add = Dry Sage, change = br_blue, delete = br_red
- Selection bg: bg_sel; search: black text on Air Force Blue;
  incremental search: black on br_yellow

## ANSI terminal mapping

0 `#0a1606` 1 `#754043` 2 `#727359` 3 `#8b6220` 4 `#598392` 5 `#824c71`
6 `#ae9184` 7 `#d4cb92` 8 `#4a4b3a` 9 `#F1502F` 10 `#d4cb92` 11 `#c98f2e`
12 `#7fa3b2` 13 `#b07a9d` 14 `#d9c6b8` 15 `#f2efdd`
foreground `#e6e1c5`, background `#0e2009`, cursor `#ae9184`,
selection bg `#1d3a13`.

## Contrast rules (measured against `#0e2009`)

- Body/primary text must be >= 7:1: Sand Dune (12.97), Dry Sage (10.38),
  br_tan (10.35), fg_bright (14.78).
- Syntax/accent text must be >= 4.5:1: br_yellow (6.06), br_blue (6.33),
  Dusty Taupe (5.84), br_magenta (4.98).
- Errors: Brick Ember `#F1502F` (4.82) is the red accent for both text and
  terminal use — the old `#cc0000` (2.90) was retired for failing AA.
- Muted/de-emphasized text (comments, line numbers): Dusty Olive (3.51)
  is the accepted floor; do not go lower for any readable text.
- Never use as text colors: Bitter Chocolate (2.09), Grape Soda (2.62),
  Golden Earth (3.14) — these are terminal-ANSI or background-blend colors
  only; use their bright variants for text.

## How to apply to a new target

1. Read the canonical files (`lazyvim/colors/moss.lua`,
   `home/dotfiles/kitty/moss.conf`) for the exact current values.
2. Map the target's color slots to the semantic mapping above, not just the
   raw palette — the point is consistent meaning (strings = sage,
   keywords = mauve, etc.), not arbitrary color placement.
3. For text colors, verify contrast against `#0e2009` meets the floors
   above; prefer the derived brights over raw palette colors.
4. In this NixOS repo, app configs live under `home/dotfiles/<app>/` and
   are wired via home-manager; a rebuild
   (`sudo nixos-rebuild switch --flake ~/nixos#$(hostname)`) is required
   for changes to take effect.
