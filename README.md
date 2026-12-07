# Bedrock WishMaster

Bedrock WishMaster is a Minecraft Bedrock Edition add-on (behavior pack with a script module) that lets players obtain any item instantly by typing its item id in chat, so you never need to run a `/give` command by hand. It validates every request, blocks dangerous technical items like command blocks and bedrock, cancels the chat message and gives the item directly to the player.

## Install

1. Open the `ChatItemGiver.mcaddon` file on a device running Minecraft Bedrock Edition (Windows, Android, iOS or consoles that support add-on imports).
2. Minecraft imports the behavior pack automatically.
3. Create or edit a world and enable cheats (the add-on uses the `/give` command).
4. In the world settings, add the "Chat Item Giver" behavior pack to the world and start it.

## Use

1. Join the world and open chat.
2. Type a vanilla item id, for example `diamond_sword`, `iron_pickaxe` or `golden_apple`.
3. The message is cancelled and you receive 1 of that item, confirmed by a green chat message.
4. Alternatively use the explicit form `.give <item>`, for example `.give diamond_block`.
5. If the id is invalid or the item does not exist, you get a red error message and no item.
6. Technical items such as `command_block`, `structure_block`, `barrier`, `bedrock` and similar are blocked and cannot be requested.

Notes:
- Item ids follow vanilla naming with underscores, e.g. `netherite_ingot`, `oak_planks`.
- Custom add-on item ids also work if the item exists in the world.
- Requires Minecraft Bedrock 1.26.40 or newer.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/04b850b0-297d-4ec5-82fa-b04713831bc3?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=04b850b0-297d-4ec5-82fa-b04713831bc3
