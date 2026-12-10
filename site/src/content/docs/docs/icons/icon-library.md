---
title: The icon library
description: Browse icons by set and category, search every set at once, change the preview size, and pick an icon.
sidebar:
  order: 1
---

Open the library from a menu item's toolbar: **Add icon → Browse Icon Library**. If the site allows no custom icons and no SVG uploads, **Add icon** opens the library straight away.

![The Icon Library with icons grouped by category](~/assets/screenshots/screenshot-4.png)

## Sets and categories

The sidebar lists each icon set with its categories:

- **WordPress** is the built-in set of 297 icons: WordPress's own icons plus social and brand logos. Its categories are Arrows, Blocks, Devices, Editor, Logos and Media. The social and brand icons are under Logos.
- **Icon API collections**, on WordPress 7.1 and later. Core's icons and every collection a theme or plugin registers get their own entry. See [WordPress Icon API](/enable-navigation-icons/docs/icons/icon-api/).
- **Icon Block sets**, if a plugin has [registered one](/enable-navigation-icons/docs/developers/icon-sets/).

Each set starts with **All**, which shows every icon in it, and shows how many icons each category holds.

## Search

Type in the search field to look through every set at once, whatever is selected in the sidebar. It matches the icon's name and, for sets that provide them, its keywords. The header shows how many icons match.

## Preview size

The **Preview size** slider in the header makes the icons in the grid bigger or smaller, from 24 to 72 pixels, so detailed icons are easier to tell apart. It only changes the preview. The size on your site comes from the item's [Icon size](/enable-navigation-icons/docs/settings/item-settings/) setting.

## Picking an icon

Click an icon to add it to the menu item and close the library. Icons from the built-in set and from Icon API collections are stored by name, so no SVG is saved into your content. Icons from Icon Block sets are stored as SVG.

Icons drawn with strokes rather than fills, such as outline sets, switch on **No icon fill** for the item automatically if the set says they need it.

To change the icon later, click **Replace icon** in the toolbar. To remove it, choose **Reset** from the same menu.
