// Emad (additive, doc 13 §4.2; doc 14 §5.2 + §5.3): the one loader of the vendored
// `<emad-twin-viewer>` bundle, shared by the emad-twin panel and the overview card. The
// content-hashed file names come from the build's manifest, imported at build time, so a new
// bundle is always a new file name for the Home Assistant static cache (/static/ is cached
// for a month) and the two hosts can never disagree on which bundle is current. Lives outside
// `src/emad/embed/` on purpose: gather-static ships that directory wholesale at /static/emad/.
import type { HomeAssistant } from "../../types";
import embedManifest from "../embed/manifest.json";

export const EMBED_BASE = "/static/emad/";

/** The url_path `emad_bms` registers the twin panel under once a revision is complete on disk. */
export const TWIN_PANEL_URL_PATH = "emad-twin";

/** Fired by the card-layout viewer's "open the full twin" control (bubbles, composed). */
export const EMAD_TWIN_OPEN_EVENT = "emad-twin-open";

export interface EmadTwinConfig {
  revision: number | null;
  synced: boolean;
  stale?: boolean;
  staleReason?: string | null;
  cloudRevision?: number | null;
  building?: { id: string; name?: string | null } | null;
  localAssetBase?: string;
}

/** The `config` block of the emad-twin panel registration (`emad_bms/panel.py`). */
export interface EmadTwinPanelConfig {
  section?: string;
  twin?: EmadTwinConfig | null;
}

export interface EmadTwinOpenDetail {
  floorId: string | null;
  placementId: string | null;
  view: string;
}

export interface EmadTwinViewerElement extends HTMLElement {
  hass: HomeAssistant;
  panelConfig: EmadTwinPanelConfig | null;
  layout: "page" | "card";
}

declare global {
  interface HTMLElementTagNameMap {
    "emad-twin-viewer": EmadTwinViewerElement;
  }
}

export const embedStylesheetHref = (): string =>
  `${EMBED_BASE}${embedManifest.css}`;

let embedLoad: Promise<void> | undefined;

/** Imports the bundle once per page; every host awaits the same promise. */
export function loadEmbed(): Promise<void> {
  if (!embedLoad) {
    embedLoad = import(
      /* webpackIgnore: true */ `${EMBED_BASE}${embedManifest.js}`
    ).then(() => undefined);
  }
  return embedLoad;
}

/** The twin panel's config as `hass.panels` carries it, or null before the first complete sync. */
export const twinPanelConfig = (
  hass: HomeAssistant | undefined
): EmadTwinPanelConfig | null =>
  (hass?.panels?.[TWIN_PANEL_URL_PATH]?.config as
    EmadTwinPanelConfig | null | undefined) ?? null;

export const twinIsSynced = (
  config: EmadTwinPanelConfig | null | undefined
): boolean => Boolean(config?.twin?.synced && config.twin.revision != null);

/** `/emad-twin?view=…&floor=…&inspect=device::…` — the panel's deep-link shape (twin-route-state). */
export const twinPanelHref = (detail?: Partial<EmadTwinOpenDetail>): string => {
  const params = new URLSearchParams();
  if (detail?.view) params.set("view", detail.view);
  if (detail?.floorId) params.set("floor", detail.floorId);
  if (detail?.placementId) {
    params.set("inspect", `device::${detail.placementId}`);
  }
  const query = params.toString();
  return `/${TWIN_PANEL_URL_PATH}${query ? `?${query}` : ""}`;
};
