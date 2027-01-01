---
description: Aegis fields, which stop other groups from building or reinforcing on your land.
---

# Aegis

An Aegis raises a field that stops anyone outside your [group](./groups) from doing certain things in it. Craft one at
the [Aegis Workbench](./recipes#workbenches), place it, and [reinforce](./reinforcement) it to your group. Without a
reinforcement it does nothing.

## Types

| | Type | Stops outsiders from | Area | Strength | Full strength after |
|---|---|---|---|--:|--:|
| ![](/items/aegis-frontier.png) | Frontier | Reinforcing | 129×129, at any height | 50 | 6 hours |
| ![](/items/aegis-citadel.png) | Citadel | Placing blocks | 33×33, from its base to the sky | 200 | 24 hours |
| ![](/items/aegis-vault.png) | Vault | Placing blocks | 9×9×9 | 1,000 | 48 hours |

- **Frontier** claims land. Others can still build there, but they can't lock anything down.
- **Citadel** protects a town from being built over.
- **Vault** protects a small, valuable place, including underground.

An Aegis never stops anyone from walking in or breaking blocks. That's what walls and reinforcements are for.

## Strength

A new Aegis starts at a tenth of its strength and grows to full over time, so put it up before you need it.

Each attempt it stops wears it down by 1, but no more than once every 5 seconds. At zero, the field goes down and stays
down until it's repaired.

## Repairs

Use the Aegis to see its strength and repair it. You need the Manage Aegis permission.

| Type | Repaired with | Strength restored by each |
|---|---|--:|
| Frontier | Basic Reinforcement | 5 |
| Citadel | Ironclad Reinforcement | 10 |
| Vault | Fortified Reinforcement | 25 |

A growing Aegis can only be repaired up to what it has grown to so far.

`/aegis` lists the Aegis of the groups you can manage them for.

## Overlapping fields

Fields can overlap, even those of different groups, and all of them apply. When several would stop the same attempt, the
nearest one wears down. If that one wore down in the last 5 seconds, the next nearest does instead.
