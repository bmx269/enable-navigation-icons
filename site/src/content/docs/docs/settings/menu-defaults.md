---
title: Menu defaults
description: Set icon size, spacing, position and colours once on the Navigation block, and override them on any item.
sidebar:
  order: 2
---

Instead of styling every item, set the icon options once on the Navigation block. Every item in the menu follows them, including submenu items, items in a saved Navigation menu, and Ollie Menu Designer dropdown items.

## Set the defaults

1. Select the Navigation block itself, not an item inside it. The **Select parent block** button in an item's toolbar gets you there.
2. In the Settings tab, open **Default Icon Settings**.
3. Set the options. They are the same as an item's [Icon settings](/enable-navigation-icons/docs/settings/item-settings/), with the same options shown by default and the rest in the **⋮** menu.
4. For colours, open the Styles tab and use **Default Icon Color** and **Default Icon Hover Color**.

![Default Icon Settings on the Navigation block](~/assets/screenshots/screenshot-6.png)

![Default icon and hover colours in the Navigation block's Styles tab](~/assets/screenshots/screenshot-7.png)

## Override one item

Select the item and turn off **Use default icon settings** in its **Icon settings** panel. The item then uses only its own settings and colours, and ignores the menu defaults. Turn it back on to follow the defaults again.

A common pattern: set the defaults for your text links, then switch the social links at the end of the menu to their own settings with **Hide label (icon only)** on.

## Which settings apply

An item uses the defaults when **Use default icon settings** is on, which it is for every new item. The icon itself always comes from the item: the Navigation block sets how icons look, not which icon each item shows.
