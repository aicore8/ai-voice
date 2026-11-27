import { input, inventory, notify, onServerEvent } from "@aicore8/lib/client";
import { CHANNEL_MAX } from "common/channel";
import { Locale } from "common";
import { EVENTS } from "common/voice";
import { radio } from "./radio";
import { state } from "./state";

/**
 * The radio item's client half (kora_voice, GPL-3.0): the frequency dialog after a use, and leaving the radio when the
 * last radio item is gone (leaving is always allowed; joining is the server's call).
 */
let open = false;

onServerEvent(EVENTS.openRadio, async () => {
  if (open) return;
  open = true;
  try {
    const values = await input({
      title: Locale("RADIO_DIALOG_TITLE"),
      confirm: Locale("RADIO_DIALOG_CONFIRM"),
      fields: [
        {
          name: "channel",
          label: Locale("RADIO_DIALOG_FREQUENCY"),
          type: "number",
          min: 0,
          max: CHANNEL_MAX,
          placeholder: String(state.radioChannel),
        },
      ],
    });
    if (!values) return;
    const channel = Number(values.channel);
    if (!Number.isFinite(channel) || channel < 0 || channel > CHANNEL_MAX)
      return;
    radio.setChannel(channel);
  } finally {
    open = false;
  }
});

inventory.onCount((item, count) => {
  if (item !== "radio" || count > 0 || !state.settings.radioItem) return;
  if (state.radioChannel === 0) return;
  radio.setChannel(0);
  notify(Locale("RADIO_LEFT"), "info");
});
