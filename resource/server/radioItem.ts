import { inventory } from "@aicore8/lib/server";
import { EVENTS } from "common/voice";
import { content } from "./content";

/**
 * The `radio` item (kora_voice client/radio_item.lua, GPL-3.0): using it opens the frequency dialog on the client,
 * which asks through the usual radio request (the server checks access as for any script). Not registered when
 * another radio script that owns the item is installed (it may start after ai-voice), and the item rule is off while
 * one runs.
 */
const OTHER_RADIOS = [
  "qb-radio",
  "ps-radio",
  "tgiann-radio",
  "tgiann-radio-v2",
];
const running = (name: string) => {
  const state = GetResourceState(name);
  return state === "started" || state === "starting";
};

/** ai-voice owns the radio item: no other radio script is installed (checked once: the usable item is registered once). */
const owned = !OTHER_RADIOS.some(
  (name) => GetResourceState(name) !== "missing",
);

/**
 * With the panel's `radioItem` on, a player's own radio requests need a `radio` in their inventory (checked on the
 * server; script joins through the exports are not asked).
 */
export function lacksRadio(source: number): boolean {
  const { radio, radioItem } = content.settings;
  return (
    owned &&
    radio &&
    radioItem &&
    !OTHER_RADIOS.some(running) &&
    !inventory.hasItem(source, "radio")
  );
}

if (owned)
  inventory.registerUsableItem("radio", (source) => {
    const { radio, radioItem } = content.settings;
    if (radio && radioItem) emitNet(EVENTS.openRadio, source);
    return false;
  });
