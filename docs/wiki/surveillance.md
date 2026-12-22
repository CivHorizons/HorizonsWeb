---
description: Sentries and Sentinels, which alert your group to strangers and log what they do.
---

# Sentries and Sentinels

Both watch the area around them and tell your [group](./groups) when someone who isn't a member walks in. Craft them at
the [Surveillance Workbench](./recipes#workbenches).

| | Block | Reach | Alerts | Keeps a log |
|---|---|---|:-:|:-:|
| ![](/items/sentry.png) | Sentry | 10 blocks each way | ✓ | |
| ![](/items/sentinel.png) | Sentinel | 5 blocks each way | ✓ | ✓ |

They reach just as far up and down as they do to the sides.

::: tip Reinforce them
A Sentry or Sentinel does nothing until it's [reinforced](./reinforcement) to a group, and that group is the one it
works for.
:::

## Alerts

Members with the Receive Alerts permission get a message with the stranger's name and the place. The same player sets
off the same block at most once a minute.

Open `/surveillance` to mute a group's alerts and to see all of your groups' blocks.

## Logs

A Sentinel records what strangers do in its area: coming and going, breaking and placing blocks, opening containers,
and fighting. Use the Sentinel to read its log, which needs the Read Logs permission.

It keeps the last 14 days, up to 500 entries.

## When nobody visits

They need a member to come by now and then:

| Time without a member nearby | What happens |
|---|---|
| 14 days | Dormant. It no longer alerts, but a Sentinel still logs. |
| 42 days | Deactivated. It does nothing, and its log is wiped. |

It wakes up as soon as a member comes near.
