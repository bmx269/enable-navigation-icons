---
title: Support and contributing
description: Where to get help, how to report a bug or a security issue, and how to contribute code or translations.
---

## Get help

Ask questions and report problems you're not sure are bugs in the [support forum on WordPress.org](https://wordpress.org/support/plugin/enable-navigation-icons/). The [FAQ](/enable-navigation-icons/docs/faq/) answers the most common ones.

## Report a bug

Bugs go in the [GitHub issue tracker](https://github.com/bmx269/enable-navigation-icons/issues). Search it first, in case someone has already reported the same thing, then [open a new issue](https://github.com/bmx269/enable-navigation-icons/issues/new).

A report is much quicker to fix when it includes:

- **Versions:** WordPress, PHP and Enable Navigation Icons. They are on **Dashboard → Updates** and **Plugins**, or under **Tools → Site Health → Info**.
- **Theme**, and any plugin involved, such as Ollie Menu Designer or an SVG upload plugin
- **Where the icon came from:** the built-in library, an Icon API collection, pasted SVG or the Media Library. For pasted SVG, include the code.
- **Steps to reproduce**, starting from a fresh menu item if you can
- **What you expected** and **what happened instead**, with a screenshot of the editor or the page
- **Errors** from the browser console (**F12 → Console**) if the editor misbehaves

If you can reproduce it in [WordPress Playground](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/bmx269/enable-navigation-icons/main/blueprint.json), say so: it rules out the rest of your site.

## Report a security issue

Don't open a public issue or forum post for a security problem. Report it privately through [GitHub's vulnerability reporting](https://github.com/bmx269/enable-navigation-icons/security/advisories/new), so it can be fixed before it is disclosed.

## Suggest a feature

Open a [GitHub issue](https://github.com/bmx269/enable-navigation-icons/issues/new) describing what you want to do and why. A screenshot or sketch of the menu you're trying to build helps.

## Contribute code

Pull requests are welcome against `main`. For anything larger than a small fix, open an issue first so we can agree on the approach.

You need Node.js 22 and npm.

```bash
git clone https://github.com/bmx269/enable-navigation-icons.git
cd enable-navigation-icons
npm install
npm start            # rebuild on change while you work
npm run playground   # WordPress Playground with the plugin mounted
```

Before opening a pull request:

```bash
npm run build        # production build, including the icon manifest
npm run lint:js
npm run lint:css
```

The same build and lint checks run on every pull request. Code follows the [WordPress coding standards](https://developer.wordpress.org/coding-standards/wordpress-coding-standards/), user-facing text is translatable with the `enable-navigation-icons` text domain, and SVG output is sanitized. [CLAUDE.md](https://github.com/bmx269/enable-navigation-icons/blob/main/CLAUDE.md) in the repository documents the architecture, attributes and hooks in detail, and [How it works](/enable-navigation-icons/docs/developers/how-it-works/) summarizes them.

## Improve the docs

Every docs page has an **Edit page** link at the bottom that opens its source on GitHub. The site lives in the repository's `site/` folder.

## Translate

Translations are managed on [translate.wordpress.org](https://translate.wordpress.org/projects/wp-plugins/enable-navigation-icons/). Sign in with your WordPress.org account, pick your language, and suggest translations. WordPress downloads them automatically once a language is approved.

## Leave a review

If the plugin is useful to you, a [review on WordPress.org](https://wordpress.org/support/plugin/enable-navigation-icons/reviews/) helps other people find it.
