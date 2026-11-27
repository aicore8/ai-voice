import { inventory, onClientEvent, PlayerMap } from "@aicore8/lib/server";
import { EVENTS } from "common/voice";
import { content } from "./content";
import { players } from "./state";

/**
 * The megaphone (whip_voice server/megaphone.lua, LGPL-3.0): using the `megaphone` item raises it, and the server sets
 * the player's range to the panel's `megaphoneRange` (both backends, through the same script range as
 * `setPlayerRange`); using it again, or the client saying the hold ended (a vehicle, a weapon, down, the item gone),
 * lowers it and gives the range back. A client that never says so keeps no more than the item it owns gives.
 */
/** Players with the megaphone up (a PlayerMap forgets a player who leaves). */
const up = new PlayerMap<true>();

function lower(source: number): void {
  if (!up.has(source)) return;
  up.delete(source);
  players.setRange(source, null);
  emitNet(EVENTS.megaphone, source, false);
}

function raise(source: number): void {
  const ped = GetPlayerPed(String(source));
  if (!ped || GetVehiclePedIsIn(ped, false) !== 0) return;
  if (!players.setRange(source, content.settings.megaphoneRange)) return;
  up.set(source, true);
  emitNet(EVENTS.megaphone, source, true);
}

inventory.registerUsableItem("megaphone", (source) => {
  if (up.has(source)) lower(source);
  else if (content.settings.megaphone) raise(source);
  return false;
});

onClientEvent(EVENTS.megaphoneDown, (source) => lower(source), {
  rate: { count: 2, windowMs: 1000 },
});
