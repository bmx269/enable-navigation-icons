---
title: WordPress Icon API
description: How the plugin uses and publishes icons through the SVG Icon API added in WordPress 7.1.
sidebar:
  order: 2
---

WordPress 7.1 added an SVG Icon API: a registry where core, themes and plugins register icons by name for any block or plugin to use. Enable Navigation Icons works with it in both directions. On WordPress 6.9 and 7.0 none of this applies, and the plugin uses the icons it ships with.

## Icon API icons in the library

Each collection registered with the Icon API is listed in the icon library's sidebar, next to the built-in set. That includes core's own icons and any collection your theme or another plugin registers. An icon picked from a collection is stored by its registry name, such as `core/plus`, and rendered with `wp_get_icon()` when the page loads.

The library only downloads the registry when you open it, or when the item you select already uses a registry icon.

## The plugin's icons for everyone else

The plugin publishes its 297 built-in icons as the `enable-navigation-icons` collection. The core Icon block, other plugins and the REST API can use them like any other registered icon:

```php
echo wp_get_icon( 'enable-navigation-icons/wordpress-github' );
```

Icons are registered by file, so WordPress only reads and sanitizes an icon the first time it is used.

## Icon names

Built-in icons are named `enable-navigation-icons/<name>`, where `<name>` is the icon's name in kebab case, for example `wordpress-star-filled` or `wordpress-github`. These names are stored in your content, so they never change between releases.

The `has-icon__*` class on the menu item drops the plugin's own prefix, so a built-in icon gives `has-icon__wordpress-github`, as it did before the Icon API existed. Icons from other collections keep their collection in the class, with the slash turned into a hyphen: `core/plus` gives `has-icon__core-plus`.
