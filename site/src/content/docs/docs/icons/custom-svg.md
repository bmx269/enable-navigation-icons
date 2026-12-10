---
title: Custom SVG
description: Paste your own SVG code, pick an SVG from the Media Library, or add icon sets from the Icon Block plugin.
sidebar:
  order: 3
---

## Paste SVG code

1. Select a menu item and click **Add icon → Add custom icon**.
2. Paste the SVG code. The preview shows how it will look.
3. Click **Insert custom icon**. **Clear** empties the field so you can start again.

To edit the code later, choose **Add/edit custom icon** from the item's toolbar.

![The custom icon dialog with pasted SVG code beside a preview](~/assets/screenshots/screenshot-8.png)

For stroke-based icons, such as those from Lucide or Feather, also turn on **No icon fill (stroke only)** in the item's settings, or in the menu defaults. Without it the shapes are filled in.

For colours to work, the icon should draw with `currentColor` or no colour at all. Colours written into the SVG, such as `fill="#000"`, stay as they are.

### What is kept

Custom SVG is sanitized before it is shown on your site. The allowed elements are `svg`, `g`, `path`, `circle`, `ellipse`, `rect`, `line`, `polyline` and `polygon`, with their shape, fill, stroke, opacity and transform attributes, including `fill-rule` for shapes with holes. Everything else, such as scripts, event handlers, `style` and links, is removed.

## Pick an SVG from the Media Library

**Add icon → Open Media Library** picks an SVG you have uploaded. WordPress blocks SVG uploads by default, so this option only appears on sites that allow them, for example with an SVG upload plugin. The SVG is sanitized the same way as pasted code.

## Icon sets from the Icon Block plugin

Icon sets registered for the [Icon Block](https://wordpress.org/plugins/icon-block/) plugin through its `iconBlock.icons` JavaScript filter appear in the icon library too. See [Adding icon sets](/enable-navigation-icons/docs/developers/icon-sets/).

## How custom icons are stored

Icons picked from the built-in library or an Icon API collection are stored by name. Pasted SVG, Media Library SVGs and icons from Icon Block sets are stored as markup on the menu item, because there is nothing else to look them up from.
