---
title: Adding icons
description: Add an icon to a Navigation block link or submenu from the block toolbar, and find its settings.
sidebar:
  order: 2
---

![How it works: add an icon from the block toolbar, pick one, then style it per item or for the whole menu](~/assets/screenshots/screenshot-1.png)

## Add an icon to a menu item

1. Open a template, template part or post that has a Navigation block, in the Site Editor or the block editor.
2. Select a link or submenu inside the Navigation block.
3. Click **Add icon** in the block toolbar.
4. Choose where the icon comes from:
   - **Browse Icon Library** opens the library of built-in icons, plus [Icon API](/enable-navigation-icons/docs/icons/icon-api/) collections on WordPress 7.1 and later.
   - **Open Media Library** picks an SVG you have uploaded. It only appears on sites that allow SVG uploads.
   - **Add custom icon** lets you [paste SVG code](/enable-navigation-icons/docs/icons/custom-svg/).

![The Add icon button in the block toolbar, with its menu open](~/assets/screenshots/screenshot-3.png)

Once an item has an icon, the button reads **Replace icon**, and its menu has a **Reset** option that removes the icon.

## The icon library

The library groups the 297 built-in icons by category, and you can search them by name. On WordPress 7.1 and later, each collection registered with the Icon API is listed in the library's sidebar alongside it.

![The Icon Library with icons grouped by category](~/assets/screenshots/screenshot-4.png)

## Where the settings are

- **On a menu item:** **Icon settings** in the block sidebar's Settings tab, and **Icon** and **Icon hover** colours in the Styles tab. See [Item settings](/enable-navigation-icons/docs/settings/item-settings/).
- **On the Navigation block:** **Default Icon Settings** in the Settings tab, and **Default Icon Color** and **Default Icon Hover Color** in the Styles tab. See [Menu defaults](/enable-navigation-icons/docs/settings/menu-defaults/).

Items use the menu defaults until you turn off **Use default icon settings** on the item.

## Supported blocks

| Block | What it gets |
|---|---|
| `core/navigation` | Default icon settings for the whole menu |
| `core/navigation-link` | Icons on menu links |
| `core/navigation-submenu` | Icons on submenu items |
| `ollie/mega-menu` | Icons on dropdown items from the Ollie Menu Designer plugin |

Icons work on items added directly to a Navigation block and on items in a saved Navigation menu.
