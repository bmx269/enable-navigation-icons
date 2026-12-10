---
title: Item settings
description: Every icon setting on a single menu item, from size and position to icon-only labels, hover colour, rotation and flipping.
sidebar:
  order: 1
---

Select a menu item that has an icon and open **Icon settings** in the block sidebar. While **Use default icon settings** is on, the item follows the [Navigation block's defaults](/enable-navigation-icons/docs/settings/menu-defaults/) and its own settings are hidden. Turn it off to set them here.

![Icon settings for an Instagram link with Hide label switched on](~/assets/screenshots/screenshot-5.png)

The panel works like core's block settings panels. Common options are always shown. The rest are added from the panel's **⋮** menu, and any option that already has a value stays visible. Each option can be reset on its own, and **Reset all** restores the defaults.

## Shown by default

| Setting | What it does |
|---|---|
| **Icon size** | Width and height of the icon, in px, em or rem. Em scales with the menu's text. |
| **Icon spacing** | The gap between the icon and the label, in px, em or rem. |
| **Show icon on left** | Put the icon before the label. Off puts it after. |
| **Hide label (icon only)** | Hide the label visually. It stays in the page, so screen readers still announce the link by name. In the editor the label shows faded while the item is selected, so you can still edit it. |

## In the panel menu

| Setting | What it does |
|---|---|
| **Justify space between** | Push the icon and label to opposite ends of the item. Useful in full-width or vertical menus. |
| **No icon fill (stroke only)** | Draw the icon's outline instead of filling it. Turn this on for stroke-based sets such as Lucide. |
| **Icon vertical alignment** | Top, center or bottom, for labels that wrap onto more than one line. |
| **Icon offset** | Nudge the icon up or down, in px, %, em or rem. Negative values move it up. |
| **Icon rotation** | Rotate the icon clockwise, in 15 degree steps. |
| **Flip horizontally** / **Flip vertically** | Mirror the icon. Flipping and rotation combine. |

## Colours

Icon colours are in the block sidebar's **Styles** tab:

- **Icon** sets the icon's colour from the theme palette or any custom colour.
- **Icon hover** sets a different colour on hover and when the item has keyboard focus.

Without a colour, the icon uses the link's text colour.

## Works with any icon

Every setting applies to the wrapper around the icon, never to the SVG inside it, so they work the same for built-in icons, Icon API icons and your own SVG.
