---
title: CSS classes and attributes
description: The classes the plugin adds to menu items and icons, and the block attributes behind each setting.
sidebar:
  order: 2
---

## Classes on the menu item

These go on the item's `<li>`, so a theme can target them.

| Class | When |
|---|---|
| `has-icon__<name>` | The item has a library icon, for example `has-icon__wordpress-github`. Icon API names have the slash turned into a hyphen, so `core/plus` gives `has-icon__core-plus`. |
| `has-icon__custom` | The item has custom SVG with no name |
| `has-icon-position__left` | The icon is before the label |
| `has-justified-space-between` | Icon and label are pushed to opposite ends |
| `has-no-icon-fill` | Stroke-only rendering |
| `has-icon-align__top` | Icon aligned to the top of a wrapped label |
| `has-icon-align__bottom` | Icon aligned to the bottom of a wrapped label |
| `has-hidden-label` | The label is visually hidden (icon only) |
| `has-icon-hover-color` | A hover colour is set; the value is in `--icon-hover-color` on the content element |

Built-in icons drop the plugin's own collection prefix, so `enable-navigation-icons/wordpress-github` gives `has-icon__wordpress-github`, the same class as releases before the Icon API.

## Classes on the icon

These go on the `<span class="wp-block-navigation-item__icon">` and use the same names as the core Icon block.

| Class | When |
|---|---|
| `is-flip-horizontal` | The icon is mirrored left to right |
| `is-flip-vertical` | The icon is mirrored top to bottom |
| `has-<slug>-color` | The icon colour is a palette colour |

## Custom properties

Set on the item's `.wp-block-navigation-item__content` element:

| Property | Setting |
|---|---|
| `--icon-size` | Icon size |
| `--icon-spacing` | Icon spacing |
| `--icon-hover-color` | Icon hover colour |

## Example

Give the social icons at the end of a menu a circle behind them:

```css
.wp-block-navigation .has-hidden-label .wp-block-navigation-item__icon {
	padding: 0.4em;
	border-radius: 50%;
	background: var(--wp--preset--color--accent-1);
}
```

## Block attributes

Each setting is a pair of attributes: a default on `core/navigation`, and an override on the item.

| Setting | `core/navigation` | Item |
|---|---|---|
| Icon size | `defaultIconSize` | `iconSize` |
| Icon spacing | `defaultIconSpacing` | `iconSpacing` |
| Show icon on left | `defaultIconPositionLeft` | `iconPositionLeft` |
| Hide label | `defaultHideLabel` | `hideLabel` |
| Justify space between | `defaultJustifySpaceBetween` | `justifySpaceBetween` |
| No icon fill | `defaultHasNoIconFill` | `hasNoIconFill` |
| Vertical alignment | `defaultIconVerticalAlign` | `iconVerticalAlign` |
| Offset | `defaultIconOffset` | `iconOffset` |
| Rotation | `defaultIconRotate` | `iconRotate` |
| Flip horizontally | `defaultFlipHorizontal` | `flipHorizontal` |
| Flip vertically | `defaultFlipVertical` | `flipVertical` |
| Icon colour | `defaultCustomIconColor` | `iconColor` (palette slug) or `customIconColor` |
| Hover colour | `defaultCustomIconHoverColor` | `customIconHoverColor` |

Items also have `icon` (custom SVG markup), `iconName` (see [How an icon is stored](/enable-navigation-icons/docs/developers/how-it-works/#how-an-icon-is-stored)) and `useDefaultIconSettings`, which is `true` by default.

`core/navigation-link`, `core/navigation-submenu` and `ollie/mega-menu` all get the item attributes.
