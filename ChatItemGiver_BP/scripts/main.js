import { world, system } from "@minecraft/server";

// Item ids the player is never allowed to request
const BLOCKED_ITEMS = new Set([
    "barrier",
    "minecraft:barrier",
    "command_block",
    "minecraft:command_block",
    "chain_command_block",
    "minecraft:chain_command_block",
    "repeating_command_block",
    "minecraft:repeating_command_block",
    "command_block_minecart",
    "minecraft:command_block_minecart",
    "structure_block",
    "minecraft:structure_block",
    "structure_void",
    "minecraft:structure_void",
    "jigsaw",
    "minecraft:jigsaw",
    "debug_stick",
    "minecraft:debug_stick",
    "light_block",
    "minecraft:light_block",
    "deny",
    "minecraft:deny",
    "allow",
    "minecraft:allow",
    "border_block",
    "minecraft:border_block",
    "portal",
    "minecraft:portal",
    "end_portal",
    "minecraft:end_portal",
    "end_gateway",
    "minecraft:end_gateway",
    "minecraft:mob_spawner",
    "bedrock",
    "minecraft:bedrock",
    "moving_piston",
    "minecraft:moving_piston",
    "unknown",
    "minecraft:unknown"
]);

// Validate a plain item id like "diamond_sword" or "minecraft:diamond"
function parseItemId(raw) {
    let id = raw.trim().toLowerCase().replace(/\s+/g, "_");
    if (id.length === 0) return null;
    if (id.length > 64) return null;
    // Allow letters, digits, underscore and colon (colon only for namespace)
    if (!/^[a-z0-9_]+(:[a-z0-9_]+)?$/.test(id)) return null;
    return id;
}

world.beforeEvents.chatSend.subscribe((event) => {
    const player = event.sender;
    const message = event.message.trim();

    // Optional prefix mode: ".give <item>"
    let itemId = null;
    if (message.toLowerCase().startsWith(".give ")) {
        itemId = parseItemId(message.slice(6));
    } else {
        itemId = parseItemId(message);
    }

    if (itemId === null || BLOCKED_ITEMS.has(itemId)) {
        // Cancel the chat message so invalid or blocked requests are not shown
        event.cancel = true;
        system.run(() => {
            player.sendMessage("§cInvalid or blocked item id. Try for example: diamond_sword");
        });
        return;
    }

    // Cancel the normal chat message and give the item instead
    event.cancel = true;
    system.run(() => {
        try {
            player.runCommand(`give @s ${itemId} 1`);
            player.sendMessage(`§aGave you: §f${itemId}`);
        } catch (e) {
            player.sendMessage(`§cNo item found with id: §f${itemId}`);
        }
    });
});
