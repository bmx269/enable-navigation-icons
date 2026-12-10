---
title: How it works
description: How icons are stored, rendered and sanitized, and how the Navigation block's defaults reach its items.
sidebar:
  order: 1
---

## Rendered, not saved

Icons are added by `render_block` filters when the page is rendered, so post content and templates never contain icon markup. Requests made through the REST API are skipped, so an editor autosave can't capture it either. Deactivate the plugin and menus go back to plain text links; the settings stay in the block attributes, so icons come back on reactivation.

The filters are:

| Hook | Priority | Purpose |
|---|---|---|
| `render_block_core/navigation-link` | 10 | Adds the icon to a menu link |
| `render_block_core/navigation-submenu` | 10 | Adds the icon to a submenu item |
| `render_block_ollie/mega-menu` | 10 | Adds the icon to an Ollie Menu Designer item |
| `render_block_data` | 5 | Captures the Navigation block's attributes before its children render |
| `render_block_core/navigation` | 1000 | Releases them after its children have rendered |

## How an icon is stored

The `iconName` attribute says where an icon comes from. A slash in the name means it is a registry name.

| Source | `iconName` | `icon` | Resolved by |
|---|---|---|---|
| Built-in library | `enable-navigation-icons/wordpress-github` | empty | The plugin's own `build/icons/*.svg`, on any supported version |
| Icon API collection (7.1+) | `core/plus` | empty | `wp_get_icon()` |
| Custom SVG or Media Library | empty | the SVG | Sanitized with `wp_kses()` on output |
| Icon Block icon set | the icon's name | the SVG | Sanitized with `wp_kses()` on output |
| Content from before 1.0 | `wordpress-github` | the SVG | The stored SVG |

When `icon` holds markup it takes precedence, so content saved by older versions renders exactly as it did.

Registry markup is used as it comes from `wp_get_icon()`, which core has already sanitized. Everything else goes through the plugin's SVG allowlist.

## The markup

The icon is wrapped in a `<span>` and inserted inside the item's first `.wp-block-navigation-item__content` element: the `<a>`, or the `<button>` of a submenu that opens on click. It goes before the label when the icon is on the left, and after it otherwise.

```html
<li class="wp-block-navigation-item has-icon__wordpress-github has-icon-position__left has-hidden-label">
  <a class="wp-block-navigation-item__content" href="…" style="--icon-size:1.25em">
    <span class="wp-block-navigation-item__icon" aria-hidden="true"><svg>…</svg></span>
    <span class="wp-block-navigation-item__label">GitHub</span>
  </a>
</li>
```

Size, spacing and hover colour are custom properties on the content element. Colour, offset and rotation are inline styles on the icon `<span>`. Layout settings are [classes on the `<li>`](/enable-navigation-icons/docs/developers/css-classes/). Nothing is written into the SVG itself, so every setting works the same for every icon source.

Rotation uses the CSS `rotate` property and flipping uses `transform`, so the two combine. This matches how the core Icon block renders them.

## Menu defaults

When a Navigation block renders, its attributes are pushed onto a stack on `render_block_data`, before its children render, and popped on `render_block_core/navigation`, after they have. Each item reads the top of the stack, so defaults reach items inside a saved `wp_navigation` menu and nested Navigation blocks each get their own.

## In the editor

The editor preview applies the same classes and styles to the iframed canvas through `useStyleOverride()`. Icon API collections are fetched over REST only when the icon library is opened or the selected item uses a registry icon, and not at all on WordPress versions without the Icon API.
