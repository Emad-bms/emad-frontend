// Emad connect panel (additive, doc 19 §3.2, Appendix C): the shapes of the emad_bms WebSocket commands.

export type EmadLinkState =
  | "unenrolled"
  | "previewing"
  | "connecting"
  | "connected"
  | "cloud_unreachable"
  | "reauth_required"
  | "twin_syncing";

export interface EmadLinkSnapshot {
  state: EmadLinkState;
  reason: string | null;
  entryId: string | null;
  building: { id: string; name: string | null } | null;
  organization: { id: string | null; name: string | null } | null;
  cloud: {
    apiBase: string | null;
    transport: string;
    connected: boolean;
    connectedSince: string | null;
    lastHelloAt: string | null;
    lastSyncAt: string | null;
    outboxDepth: number;
    outboxBytes: number;
    configRevision: number;
    lastError: string | null;
  };
  twin: {
    revision: number | null;
    syncedRevision: number | null;
    progress: { done?: number; total?: number; percent?: number } | null;
  };
  versions: Record<string, string>;
  runtime: string;
  entityCount: number;
}

export interface EmadPreviewResult {
  ok: boolean;
  error?: string;
  reason?: string;
  buildingName?: string;
  organizationName?: string;
  expiresAt?: string;
  apiHost?: string;
  hostTrusted?: boolean;
  buildingId?: string | null;
  kind?: "link" | "code";
  retryAfterSeconds?: number;
}

export interface EmadRedeemResult {
  ok: boolean;
  entryId?: string;
  error?: string;
  reason?: string;
}

export const WS_STATUS = "emad_bms/link/status";
export const WS_PREVIEW = "emad_bms/link/preview";
export const WS_REDEEM = "emad_bms/link/redeem";
export const WS_DISCONNECT = "emad_bms/link/disconnect";

declare global {
  interface HASSDomEvents {
    "emad-preview": { input: string; acceptHost: boolean };
    "emad-connect": { acceptHost: boolean };
    "emad-cancel": undefined;
    "emad-reconnect": undefined;
    "emad-disconnect": undefined;
  }
}
