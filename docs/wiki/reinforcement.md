---
description: Lock blocks to your group with reinforcements, and what it takes to break them.
---

# Reinforcement

Reinforcing a block locks it to a [group](./groups):

- It takes far longer for others to break. All damage goes into the reinforcement first, and it doesn't heal.
- Only members with the Access permission can use it, if it's a chest, door, bench or anything else you can use.

## Materials

Craft these at the [Reinforcement Workbench](./recipes#workbenches). Each reinforces one block.

| | Material | Strength |
|---|---|--:|
| ![](/items/reinforcement-basic.png) | Basic Reinforcement | 25 |
| ![](/items/reinforcement-reinforced.png) | Iron Reinforcement | 150 |
| ![](/items/reinforcement-fortified.png) | Fortified Reinforcement | 600 |

Strength is counted in ordinary blocks: breaking through a strength of 25 takes as much work as mining that block 25
times. A better tool still helps.

## Modes

Open `/reinforce` to pick your group, material and mode, or use the shortcuts. Running a shortcut again turns its mode
off.

### Fortify: `/rf`

Every block you place is reinforced, using up one of your chosen material. If you run out, you can't place blocks until
you get more or turn the mode off.

`/rf <group> <material>` picks both as it turns on. Without a material, it uses the one you're holding.

### Reinforce: `/rr`

Hit a block while holding a material to reinforce it. This also works on blocks that are already reinforced to a group
you can reinforce to: hit one with another material to change it, or with the same one to restore its strength.

### Info: `/ri`

Hit a block to see its group and how much strength is left. Reinforced blocks near you sparkle, in red if they belong to
a group you can't access.

## Taking reinforcements down

Turn on bypass with `/rb` to break your own groups' reinforced blocks like ordinary ones. You need the Bypass
Reinforcements permission, and you get the material back.

::: warning
Leave some room in your inventory. If the material doesn't fit, it's lost.
:::

## Raiding

Hitting a reinforced block wears its reinforcement down, and the cracks show how much is left. Once it gives way, the
block is an ordinary block again.

Explosions wear reinforcements down too. While a reinforced block stands, it shields the blocks behind it.
