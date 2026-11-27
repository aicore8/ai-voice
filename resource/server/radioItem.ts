import { inventory } from "@aicore8/lib/server";
import { EVENTS } from "common/voice";
import { content } from "./content";

/**
 * The `radio` item (kora_voice client/radio_item.lua, GPL-3.0): using it opens the frequency dialog on the client,
 * which asks through the usual radio request (the server checks access as for any script). Not registered while
 * another radio script that owns the item runs at start.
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

if (!OTHER_RADIOS.some(running))
  inventory.registerUsableItem("radio", (source) => {
    const { radio, radioItem } = content.settings;
    if (radio && radioItem) emitNet(EVENTS.openRadio, source);
    return false;
  });
