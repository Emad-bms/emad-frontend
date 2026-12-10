import type { HassEntities, HassEntity } from "home-assistant-js-websocket";
import { describe, expect, it } from "vitest";
import { summarizeController } from "../../src/panels/emad-connect/emad-controller-summary";
import type { EmadLinkSnapshot } from "../../src/panels/emad-connect/emad-connect-types";

const entity = (id: string, state: string): HassEntity => ({
  entity_id: id,
  state,
  attributes: {},
  last_changed: "2026-10-29T00:00:00Z",
  last_updated: "2026-10-29T00:00:00Z",
  context: { id: "test", parent_id: null, user_id: null },
});

const snapshot = (
  overrides: Partial<EmadLinkSnapshot> = {}
): EmadLinkSnapshot => ({
  state: "connected",
  reason: null,
  entryId: "site",
  building: { id: "building", name: "Site" },
  organization: null,
  cloud: {
    apiBase: null,
    transport: "mqtt",
    connected: true,
    connectedSince: null,
    lastHelloAt: null,
    lastSyncAt: null,
    outboxDepth: 0,
    outboxBytes: 0,
    configRevision: 0,
    lastError: null,
  },
  twin: { revision: null, syncedRevision: null, progress: null },
  versions: {},
  runtime: "container",
  entityCount: 0,
  ...overrides,
});

describe("controller dashboard summary", () => {
  it("does not invent a connection before status is received", () => {
    expect(summarizeController({}, {}, {})).toEqual({
      deviceCount: 0,
      automationCount: 0,
      activeAutomations: 0,
      cloudState: "loading",
    });
  });
  it("counts enabled automations separately from other entities and unavailable rules", () => {
    const entities: HassEntities = Object.fromEntries(
      [
        entity("automation.lights", "on"),
        entity("automation.heating", "off"),
        entity("automation.unavailable", "unavailable"),
        entity("light.lobby", "on"),
      ].map((item) => [item.entity_id, item])
    );
    expect(summarizeController(entities, {}, {})).toMatchObject({
      deviceCount: 0,
      automationCount: 3,
      activeAutomations: 1,
    });
  });
  it("counts each local device once, including unavailable devices", () => {
    const platforms = ["zha", "zha", "mqtt", "sun", "demo", "mqtt", "group"];
    const ids = ["a", "a", "b", "service", "demo", "disabled", "virtual"];
    const states = Object.fromEntries(platforms.map((_, i) => {
      const item = entity(`sensor.channel_${i}`, i === 2 ? "unavailable" : "1");
      return [item.entity_id, item];
    }));
    const registry = Object.fromEntries(Object.keys(states).map((id, i) =>
      [id, { device_id: ids[i], platform: platforms[i] }]));
    const devices = Object.fromEntries(ids.map((id) => [id, {
      entry_type: id === "service" ? "service" as const : null,
      disabled_by: id === "disabled" ? "user" as const : null,
    }]));
    expect(summarizeController(states, registry, devices).deviceCount).toBe(2);
  });
  it.each([{ entryId: null }, { state: "unenrolled" as const }])(
    "shows not linked when enrollment is absent: %j",
    (overrides) => {
      expect(summarizeController({}, {}, {}, snapshot(overrides)).cloudState).toBe(
        "not_linked"
      );
    }
  );
  it("uses the actual cloud transport state instead of treating enrollment as connectivity", () => {
    expect(summarizeController({}, {}, {}, snapshot()).cloudState).toBe("connected");
    const offline = snapshot();
    offline.cloud.connected = false;
    expect(summarizeController({}, {}, {}, offline).cloudState).toBe("offline");
  });
  it("surfaces a required reauthorization even when the last transport state was connected", () => {
    expect(
      summarizeController({}, {}, {}, snapshot({ state: "reauth_required" })).cloudState
    ).toBe("attention");
  });
});
