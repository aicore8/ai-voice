import {
  cache,
  every,
  inventory,
  onServerEvent,
  onStop,
  requestAnimDict,
  requestModel,
} from "@aicore8/lib/client";
import { EVENTS } from "common/voice";

/**
 * The megaphone's hold (whip_voice / whip_core's `megaphone` emote, LGPL-3.0): the prop in the hand and the
 * hand-to-mouth loop while the server keeps the range up; a vehicle, a weapon, going down, the anim ending or the
 * last item gone tells the server to lower it.
 */
const ANIM = {
  dict: "anim@heists@humane_labs@finale@keycards",
  clip: "ped_a_enter_loop",
};
const PROP = "prop_megaphone_01";
let prop = 0;
let held = false;

function clear(): void {
  if (prop && DoesEntityExist(prop)) DeleteObject(prop);
  prop = 0;
  StopAnimTask(cache.ped, ANIM.dict, ANIM.clip, 1);
}

function down(): void {
  if (!held) return;
  held = false;
  watch.set(false);
  clear();
  emitNet(EVENTS.megaphoneDown);
}

const watch = every(
  250,
  () => {
    const ped = cache.ped;
    if (
      cache.vehicle !== false ||
      IsPedArmed(ped, 6) ||
      IsEntityDead(ped) ||
      !IsEntityPlayingAnim(ped, ANIM.dict, ANIM.clip, 3)
    )
      down();
  },
  { active: false, name: "megaphone hold" },
);

async function raise(): Promise<void> {
  try {
    await requestAnimDict(ANIM.dict);
    const model = await requestModel(PROP);
    const ped = cache.ped;
    const [x = 0, y = 0, z = 0] = GetEntityCoords(ped, false);
    clear();
    prop = CreateObject(model, x, y, z + 0.2, true, true, false);
    SetModelAsNoLongerNeeded(model);
    AttachEntityToEntity(
      prop,
      ped,
      GetPedBoneIndex(ped, 4154),
      0,
      -0.02,
      0.11,
      0,
      0,
      240,
      true,
      true,
      false,
      true,
      1,
      true,
    );
    TaskPlayAnim(
      ped,
      ANIM.dict,
      ANIM.clip,
      3,
      3,
      -1,
      49,
      0,
      false,
      false,
      false,
    );
    held = true;
    // The anim needs a frame to start before the watch reads it.
    setTimeout(() => held && watch.set(true), 500);
  } catch {
    emitNet(EVENTS.megaphoneDown);
  }
}

onServerEvent(
  EVENTS.megaphone,
  { args: ([on]) => [on === true] as const },
  (on) => {
    if (on) void raise();
    else {
      held = false;
      watch.set(false);
      clear();
    }
  },
);

inventory.onCount((item, count) => {
  if (item === "megaphone" && count === 0) down();
});

// A restart of ai-voice takes the networked prop and the hold with it.
onStop(clear);
