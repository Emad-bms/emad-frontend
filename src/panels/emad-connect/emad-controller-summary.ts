import type { HassEntities } from "home-assistant-js-websocket";
import type { DeviceRegistryEntry } from "../../data/device/device_registry";
import type { EntityRegistryDisplayEntry } from "../../data/entity/entity_registry";
import type { EmadLinkSnapshot } from "./emad-connect-types";

export type ControllerCloudState =
  "loading" | "not_linked" | "connected" | "offline" | "attention";

export const summarizeController = (
  entities: HassEntities,
  registry: Record<string, Pick<EntityRegistryDisplayEntry, "device_id" | "platform" | "entity_category">>,
  devices: Record<string, Pick<DeviceRegistryEntry, "entry_type" | "disabled_by">>,
  snapshot?: EmadLinkSnapshot
) => {
  const deviceIds = new Set<string>();
  for (const entity of Object.values(entities)) {
    const entry = registry[entity.entity_id];
    if (!entry?.device_id || entry.entity_category || entity.attributes.restored ||
        ["demo", "template", "group"].includes(entry.platform ?? "")) continue;
    const device = devices[entry.device_id];
    if (device && device.entry_type === null && !device.disabled_by) {
      deviceIds.add(entry.device_id);
    }
  }
  const automations = Object.values(entities).filter((entity) =>
    entity.entity_id.startsWith("automation.")
  );
  let cloudState: ControllerCloudState = "loading";
  if (snapshot) {
    if (!snapshot.entryId || snapshot.state === "unenrolled") {
      cloudState = "not_linked";
    } else if (snapshot.state === "reauth_required") {
      cloudState = "attention";
    } else {
      cloudState = snapshot.cloud.connected ? "connected" : "offline";
    }
  }
  return {
    deviceCount: deviceIds.size,
    automationCount: automations.length,
    activeAutomations: automations.filter((entity) => entity.state === "on")
      .length,
    cloudState,
  };
};
