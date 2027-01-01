---
description: Lock blocks to your group with reinforcements, and what it takes to break them.
---

# Reinforcement

Anyone can break an ordinary block or open an ordinary chest. Reinforcing a block locks it to a [group](./groups):

- **It's much harder to break.** Damage goes to the reinforcement first, and it doesn't heal unless repaired.
- **Only your group can use it.** Chests, doors, benches and anything else you can use only work for members of the group (or parent group) with Access permission.

A multiblock door, chest, bench, etc. counts as one, and needs one reinforcement.

## Your first reinforcement

1. Craft a Reinforcement Workbench at a Workbench, from 4 Iron Ingots, 10 logs and 10 stone of any kind.
2. Use it to craft a few Basic Reinforcements.
3. Open `/reinforce` and pick your group. If you don't have one yet, create it in `/groups`.
4. Run `/rr`, then hit a block while holding a Basic Reinforcement.
5. Run `/rr` again to stop.

## Materials

Each material reinforces one block.

| | Material | Strength | Ingredients | Makes |
|---|---|--:|---|--:|
| ![](/items/reinforcement-basic.png) | Basic Reinforcement | 50 | 8 stone (any) | 4 |
| ![](/items/reinforcement-ironclad.png) | Ironclad Reinforcement | 600 | 1 Iron Ingot, 4 stone (any) | 4 |
| ![](/items/reinforcement-fortified.png) | Fortified Reinforcement | 3,000 | 1 Thorium Ingot, 1 Iron Ingot | 2 |

Strength is counted in normal breaks: getting through a strength of 50 takes as much work as mining that block 50 times.

## Modes

Pick a mode in `/reinforce`, or use its shortcut. Running a shortcut again turns it off.

| Mode | Shortcut | What it does |
|---|---|---|
| Fortify | `/rf` | Reinforces every block you place |
| Reinforce | `/rr` | Reinforces blocks you hit while holding a material |
| Info | `/ri` | Shows the reinforcement of blocks you hit |

### Fortify

Each block you place uses up one of your chosen material. If you run out, you can't place blocks until you get more or
turn the mode off.

If you're holding a material when you run `/rf`, it uses that one. You can also name the group, as in
`/rf Icenia/Vault`, and a material after it.

### Reinforce

Hitting a block that isn't reinforced locks it to your chosen group. You can name the group here too, e.g. `/rr Icenia/Vault`.

If the block is already reinforced to a group you can reinforce to, it stays with that group:

- **Hit it with a different material** to swap it. You get the old material back if it's lost no more than 25% of its strength.
- **Hit it with the same material** to bring it back to full strength.

You have to wait 30 seconds after the last hit on a reinforced block before you can do either, or reinforce a new block in
its place.

### Info

Hit a block to see its group, material and remaining strength. Reinforced blocks within 16 blocks of you sparkle, in red
if they belong to a group you can't access.

## Removing reinforcements

Run `/rb` to turn on bypass. You then break your groups' reinforced blocks like ordinary ones and get the material
back, unless they've lost more than 25% of their strength. Run it again to turn it off.

::: warning
Leave some room in your inventory for now. If the material doesn't fit it's lost.
:::

## Permissions

Your role in the group decides what you can do. Owners can do everything, and the other roles start with the following:

| Permission | Lets you | Admin | Member |
|---|---|:-:|:-:|
| Reinforce | Reinforce blocks to the group | ✓ | ✓ |
| Access | Use its reinforced chests, doors and benches | ✓ | ✓ |
| Bypass Reinforcements | Break its reinforced blocks with `/rb` | ✓ | |

## Raiding

Reinforcements buy you time, but they don't make you invincible. Anyone can wear one down by hitting the block, and once
it gives way, the block is an ordinary block again.

A block can't be repaired within 30 seconds of its last hit, so keep hitting it and its owners can't undo your work.

The cracks show how worn down a reinforcement is, and they stay until it's repaired or broken. Use `/ri` to see exactly how
much is left.

Explosions wear reinforcements down too. While a reinforced block, it will shield the blocks behind it.
