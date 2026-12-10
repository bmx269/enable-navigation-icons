---
title: Frequently asked questions
description: Answers about settings, accessibility, themes, saved menus, WordPress versions and what happens when you deactivate the plugin.
---

## Where are the icon settings?

Select a menu item and look for **Icon settings** in the block sidebar's Settings tab. Menu-wide defaults are under **Default Icon Settings** on the Navigation block itself. Colours are in the Styles tab: **Default Icon Color** and **Default Icon Hover Color** on the Navigation block, and **Icon** and **Icon hover** on an item that doesn't use the defaults.

## Some options are missing from the settings panel

Only the most common options are shown at first. Open the panel's **⋮** menu to add the others: space between, no icon fill, vertical alignment, offset, rotation and flipping. Any option that already has a value is always shown.

## Why is there no "Open Media Library" option?

WordPress blocks SVG uploads by default, so the option only appears on sites that allow them, for example with an SVG upload plugin. You can still paste SVG code with **Add custom icon**.

## Are icon-only links accessible?

Yes. **Hide label (icon only)** hides the text visually but keeps it in the page, so screen readers still announce the link by its label. The icon itself is hidden from screen readers.

## Does the hover colour work for keyboard users?

Yes. The hover colour also applies when the item has keyboard focus.

## Does it work with any theme?

It works with any theme that uses the Navigation block, which includes all block themes.

## Does it work with menus saved as Navigation menus?

Yes. Icons work on items inside a saved Navigation menu as well as on items added directly to a Navigation block, and the Navigation block's defaults apply to both.

## Do I need WordPress 7.1?

No. The plugin requires WordPress 6.9. WordPress 7.1 adds the [Icon API](/enable-navigation-icons/docs/icons/icon-api/), which brings more icons into the library and shares the plugin's icons with the rest of the site.

## Is SVG code saved into my posts and templates?

Not for icons picked from a library: those are stored by name and rendered when the page loads. Custom SVG code and Media Library icons are stored with the item, because there is nothing else to look them up from.

## What happens if I deactivate the plugin?

Icons stop being shown and the menu items show just their labels. The icon settings stay in the block attributes, so icons come back if you reactivate the plugin.

## Does it work with the Ollie Menu Designer plugin?

Yes. Its mega menu dropdown items get the same icon options as standard menu items, and follow the Navigation block's defaults.

## Can I use it in my language?

Yes. All of the plugin's text can be translated, and translations are managed on [translate.wordpress.org](https://translate.wordpress.org/projects/wp-plugins/enable-navigation-icons/). WordPress downloads them automatically once a language is translated there.

## Where do I get help?

Ask in the [support forum on WordPress.org](https://wordpress.org/support/plugin/enable-navigation-icons/). Bug reports and pull requests are welcome on [GitHub](https://github.com/bmx269/enable-navigation-icons/issues).
