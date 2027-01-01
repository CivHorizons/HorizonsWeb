---
description: Groups, roles, permissions and subgroups on CivHorizons.
---

# Groups

A group is a town, a nation, or just you and a friend. Reinforced blocks, Sentries, Sentinels and Aegis all belong to
one, and your role in the group decides what you can do with them.

Open `/groups` to create a group and to manage its members, roles and invites.

Group names are 1 to 32 letters and numbers, without spaces. No two top-level groups can have the same name.

## Members

Members who may invite can invite any player who's online. The player accepts or declines in `/groups`, and joins with
the Member role.

You can only remove members, or change their role, if they rank below you. Owners can do both to anyone but themselves.

## Roles

Every group starts with three roles, ranked from highest to lowest:

- **Owner** has every permission, always.
- **Admin** runs the group day to day. It can be renamed, changed or deleted.
- **Member** is what everyone joins with. It always exists and always ranks last.

Create your own roles between Owner and Member under **Roles**. When a role is deleted, its members become Members.

## Permissions

| Permission | Lets you | Admin | Member |
|---|---|:-:|:-:|
| Invite Members | Send and revoke invites | ✓ | |
| Remove Members | Remove members with a lower role | ✓ | |
| Assign Roles | Give members a role lower than your own | ✓ | |
| Manage Roles | Create, rename, reorder and delete lower roles, and change their permissions | | |
| Manage Subgroups | Create and delete subgroups | | |
| Delete Group | Delete the group | | |
| Reinforce | [Reinforce](./reinforcement) blocks to the group | ✓ | ✓ |
| Bypass Reinforcements | Break the group's reinforced blocks instantly and get the material back, if it's lost no more than 25% of its strength | ✓ | |
| Access | Use the group's reinforced chests, doors and benches | ✓ | ✓ |
| Receive Alerts | Hear from the group's [Sentries and Sentinels](./surveillance) | ✓ | ✓ |
| Read Logs | Read what the group's Sentinels recorded | ✓ | ✓ |
| Manage Sentries and Sentinels | Rename them | ✓ | |
| Manage Aegis | See and repair the group's [Aegis](./aegis) | ✓ | |

The ticks are what Admin and Member start with. You can't hand out a permission you don't have yourself.

## Subgroups

A group can have subgroups, and those can have subgroups of their own, up to two levels below the top. Use them for
things only some of your people should reach, such as a vault.

- A subgroup is named by its path, such as `Icenia/Vault`. Type the path wherever a command asks for a group.
- **Membership flows down.** Members of a group belong to all of its subgroups, with the same role or a higher one.
- **It doesn't flow up.** You can invite someone to a subgroup alone, and they get nothing in the groups above it.
- **Roles are shared.** The whole tree uses the top-level group's roles.
- **You can raise someone in a subgroup**, giving them a higher role there than they have above it. You can't lower
  them.

::: tip
Everyone in a parent group is also in its subgroups. To keep something from ordinary members, take the Access permission
away from the Member role and give the people you trust a higher role in the subgroup.
:::

## Deleting a group

Only a server admin can restore a deleted group. Blocks reinforced to it stay reinforced, but nobody can use them as a
member any more.
