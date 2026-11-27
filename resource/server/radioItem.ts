import { every, inventory, PlayerMap } from "@aicore8/lib/server";
import { EVENTS } from "common/voice";
import { content } from "./content";
import { groups, players } from "./state";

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

/**
 * Players whose own request put them on a frequency while the item rule was on. A radio taken away (robbed, stashed)
 * takes them off within 10 s even if they never press talk again; script joins through the exports are not swept.
 */
const tuned = new PlayerMap<true>({ onDrop: () => sweep.set(tuned.size > 0) });

const sweep = every(
  10_000,
  () => {
    const { radio, radioItem } = content.settings;
    // The rule is off (panel, or another radio script now runs): nobody to watch.
    if (!radio || !radioItem || OTHER_RADIOS.some(running)) tuned.clear();
    for (const source of tuned.keys()) {
      if (!players.get(source)?.radios.size) tuned.delete(source);
      else if (!inventory.hasItem(source, "radio")) {
        tuned.delete(source);
        groups.setRadio(source, 0);
      }
    }
    sweep.set(tuned.size > 0);
  },
  { active: false, name: "radio item sweep" },
);

/** A player's own join passed the item rule: watched until they leave or lose the radio. */
export function noteRadioJoin(source: number): void {
  if (!owned || !content.settings.radioItem) return;
  tuned.set(source, true);
  sweep.set(true);
}

if (owned)
  inventory.registerUsableItem("radio", (source) => {
    const { radio, radioItem } = content.settings;
    if (radio && radioItem) emitNet(EVENTS.openRadio, source);
    return false;
  });
