import { every, inventory, PlayerMap } from "@aicore8/lib/server";
import { CORE } from "@aicore8/shared";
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
 * takes them off at once, even if they never press talk again: the inventory's item count event (ai-inventory), or a
 * 10 s check with an inventory that does not report counts. Script joins through the exports are not watched;
 * leaving every frequency ends the watch.
 */
const tuned = new PlayerMap<true>({ onDrop: () => refresh() });

/** A watched player who no longer has a radio leaves every frequency. */
function check(source: number): void {
  if (!lacksRadio(source)) return;
  tuned.delete(source);
  groups.setRadio(source, 0);
}

const sweep = every(
  10_000,
  () => {
    const { radio, radioItem } = content.settings;
    // The rule is off (panel, or another radio script now runs): nobody to watch.
    if (!radio || !radioItem || OTHER_RADIOS.some(running)) tuned.clear();
    for (const source of tuned.keys()) check(source);
    refresh();
  },
  { active: false, name: "radio item sweep (inventory without count events)" },
);

/** Whether the active inventory reports item counts; asked again when ai-core's inventory changes. */
let counted = inventory.reportsCounts();

/** The sweep runs only while someone is watched and the inventory does not report counts. */
function refresh(): void {
  sweep.set(tuned.size > 0 && !counted);
}

on(CORE.inventoryChangedEvent, () => {
  counted = inventory.reportsCounts();
  refresh();
});

inventory.onCount((source, item, count) => {
  if (item === "radio" && count === 0 && tuned.has(source)) check(source);
});

groups.onRadioLeft((source) => {
  if (!tuned.has(source)) return;
  tuned.delete(source);
  refresh();
});

/**
 * A player's own join passed the item rule: watched until they leave every frequency or lose the radio. Only once they
 * are on `channel`: a refused join leaves no watch behind (it could later kick a script join).
 */
export function noteRadioJoin(source: number, channel: number): void {
  if (!owned || !content.settings.radioItem) return;
  if (!players.get(source)?.radios.has(channel)) return;
  tuned.set(source, true);
  refresh();
}

if (owned)
  inventory.registerUsableItem("radio", (source) => {
    const { radio, radioItem } = content.settings;
    if (radio && radioItem) emitNet(EVENTS.openRadio, source);
    return false;
  });
