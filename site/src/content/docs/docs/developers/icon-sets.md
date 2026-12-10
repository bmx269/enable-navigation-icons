---
title: Adding icon sets
description: Add your own icons to the icon library, with the WordPress Icon API or the Icon Block plugin's JavaScript filter.
sidebar:
  order: 3
---

There are two ways to add icons to the library.

## With the WordPress Icon API (7.1+)

Register a collection with the Icon API and it appears in the library automatically. This is the better choice on 7.1 and later: picks are stored by name, so content stays free of SVG markup, and the same icons are available to the core Icon block and any other plugin. See [WordPress Icon API](/enable-navigation-icons/docs/icons/icon-api/).

## With the `iconBlock.icons` filter

The plugin applies the [Icon Block](https://wordpress.org/plugins/icon-block/) plugin's `iconBlock.icons` JavaScript filter to its library, so a set registered for Icon Block shows up here too, and a set registered here shows up in Icon Block. This works on every supported WordPress version.

Enqueue a script for the block editor with `wp-hooks` and `wp-i18n` as dependencies:

```js
wp.hooks.addFilter( 'iconBlock.icons', 'my-plugin/icons', ( types ) => [
	...types,
	{
		type: 'my-icons',
		title: 'My icons',
		isDefault: false,
		categories: [ { name: 'shapes', title: 'Shapes' } ],
		icons: [
			{
				name: 'my-icons-dot',
				title: 'Dot',
				categories: [ 'shapes' ],
				icon: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="6"/></svg>',
			},
			{
				name: 'my-icons-ring',
				title: 'Ring',
				categories: [ 'shapes' ],
				hasNoIconFill: true,
				icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="6"/></svg>',
			},
		],
	},
] );
```

| Field | Purpose |
|---|---|
| `type` | A unique slug for the set. Don't use `wordpress`, which is the plugin's own set. |
| `title` | The set's name in the library sidebar |
| `isDefault` | Open this set first when the library opens |
| `categories` | Categories within the set, for the sidebar |
| `icons[].name` | Unique icon name. It becomes the `has-icon__<name>` class. |
| `icons[].title` | The name shown in the library, and what search matches |
| `icons[].keywords` | Optional extra search terms, in lower case |
| `icons[].icon` | An SVG string or a React element |
| `icons[].hasNoIconFill` | Turn on stroke-only rendering when this icon is picked |

Icons from these sets are stored as SVG markup on the menu item, because the server has no other way to look them up, and are sanitized with the plugin's SVG allowlist on output.

## Turning off custom SVG

The `iconBlock.enableCustomIcons` filter hides **Add custom icon**, so editors can only pick from the library:

```js
wp.hooks.addFilter( 'iconBlock.enableCustomIcons', 'my-plugin/no-custom', () => false );
```
