// Emad connect panel (additive, doc 19 §3.2 `connected` / `cloud_unreachable` / `reauth_required` /
// `twin_syncing`): the status page the panel becomes after enrolment.
import { mdiCloudCheckVariant, mdiCloudOffOutline, mdiLinkOff } from "@mdi/js";
import type { TemplateResult } from "lit";
import { css, html, LitElement, nothing } from "lit";
import { customElement, property } from "lit/decorators";
import { formatDateTime } from "../../common/datetime/format_date_time";
import { fireEvent } from "../../common/dom/fire_event";
import { navigate } from "../../common/navigate";
import type { LocalizeFunc } from "../../common/translations/localize";
import "../../components/ha-alert";
import "../../components/ha-button";
import "../../components/ha-svg-icon";
import type { HomeAssistant } from "../../types";
import type { EmadLinkSnapshot } from "./emad-connect-types";

@customElement("emad-connect-status")
export class EmadConnectStatus extends LitElement {
  @property({ attribute: false }) public hass!: HomeAssistant;

  @property({ attribute: false }) public localize!: LocalizeFunc<string>;

  @property({ attribute: false }) public snapshot!: EmadLinkSnapshot;

  @property({ type: Boolean }) public busy = false;

  @property() public error?: string;

  private _fmt(iso: string | null): string {
    return iso
      ? formatDateTime(new Date(iso), this.hass.locale, this.hass.config)
      : this.localize("ui.panel.emad-connect.status.never");
  }

  protected render(): TemplateResult {
    const t = (key: string, args?: Record<string, string | number>) =>
      this.localize(`ui.panel.emad-connect.${key}`, args);
    const snapshot = this.snapshot;
    const building = snapshot.building?.name ?? snapshot.building?.id ?? "";
    const state = snapshot.state;
    const isOwner = !!this.hass.user?.is_owner;
    const versions = Object.entries(snapshot.versions || {})
      .map(([key, value]) => `${key} ${value}`)
      .join(" · ");
    const twinSynced = snapshot.twin.syncedRevision;
    return html`
      ${
        state === "reauth_required"
          ? html`<ha-alert
              alert-type="error"
              .title=${t("status.reauth_required")}
            >
              ${snapshot.reason ?? ""}
            </ha-alert>`
          : state === "cloud_unreachable"
            ? html`<ha-alert alert-type="warning">
                ${t("status.cloud_unreachable", { since: this._fmt(snapshot.cloud.lastSyncAt) })}
                ${snapshot.cloud.lastError ? html`<br /><code>${snapshot.cloud.lastError}</code>` : nothing}
              </ha-alert>`
            : html`<div class="head">
                <ha-svg-icon
                  class="ok"
                  .path=${mdiCloudCheckVariant}
                ></ha-svg-icon>
                <h2>${t("status.connected", { building })}</h2>
              </div>`
      }
      ${
        state === "twin_syncing" && snapshot.twin.progress
          ? html`<ha-alert alert-type="info">
              ${t("status.twin_syncing", {
                done: snapshot.twin.progress.done ?? 0,
                total: snapshot.twin.progress.total ?? 0,
              })}
            </ha-alert>`
          : nothing
      }
      <dl>
        <dt>${t("status.building")}</dt>
        <dd>${building}</dd>
        <dt>${t("status.organization")}</dt>
        <dd>
          ${snapshot.organization?.name ?? snapshot.organization?.id ?? "—"}
        </dd>
        <dt>${t("status.cloud")}</dt>
        <dd>${snapshot.cloud.apiBase ?? "—"}</dd>
        <dt>${t("status.transport")}</dt>
        <dd>${snapshot.cloud.transport.toUpperCase()}</dd>
        <dt>${t("status.last_hello")}</dt>
        <dd>${this._fmt(snapshot.cloud.lastHelloAt)}</dd>
        <dt>${t("status.last_sync")}</dt>
        <dd>${this._fmt(snapshot.cloud.lastSyncAt)}</dd>
        <dt>${t("status.outbox")}</dt>
        <dd>${snapshot.cloud.outboxDepth}</dd>
        <dt>${t("status.config_revision")}</dt>
        <dd>
          ${snapshot.cloud.configRevision} ·
          ${t("status.entity_count", { count: snapshot.entityCount })}
        </dd>
        <dt>${t("status.twin")}</dt>
        <dd>
          ${
            twinSynced != null
              ? t("status.twin_revision", { revision: twinSynced })
              : t("status.twin_not_synced")
          }
          ${
            snapshot.twin.revision != null &&
            snapshot.twin.revision !== twinSynced
              ? html` (${t("status.twin_revision", { revision: snapshot.twin.revision })})`
              : nothing
          }
        </dd>
        <dt>${t("status.runtime")}</dt>
        <dd>${snapshot.runtime}</dd>
        <dt>${t("status.versions")}</dt>
        <dd>${versions || "—"}</dd>
      </dl>
      ${
        this.error
          ? html`<ha-alert alert-type="error"
              >${t(`error.${this.error}`) || this.error}</ha-alert
            >`
          : nothing
      }
      <div class="actions">
        ${
          this.hass.panels?.["emad-twin"] && twinSynced != null
            ? html`<ha-button
                appearance="plain"
                variant="neutral"
                @click=${this._openTwin}
              >
                ${t("status.open_twin")}
              </ha-button>`
            : nothing
        }
        ${
          state === "reauth_required"
            ? html`<ha-button
                variant="brand"
                appearance="filled"
                .disabled=${this.busy}
                @click=${this._reconnect}
              >
                ${t("status.reconnect")}
              </ha-button>`
            : nothing
        }
        ${
          isOwner
            ? html`<ha-button
                variant="danger"
                appearance="plain"
                .loading=${this.busy}
                .disabled=${this.busy}
                @click=${this._disconnect}
              >
                <ha-svg-icon
                  slot="start"
                  .path=${state === "reauth_required" ? mdiLinkOff : mdiCloudOffOutline}
                ></ha-svg-icon>
                ${t("status.disconnect")}
              </ha-button>`
            : nothing
        }
      </div>
    `;
  }

  private _openTwin(): void {
    navigate("/emad-twin");
  }

  private _reconnect(): void {
    fireEvent(this, "emad-reconnect");
  }

  private _disconnect(): void {
    if (
      window.confirm(
        this.localize("ui.panel.emad-connect.status.disconnect_confirm")
      )
    ) {
      fireEvent(this, "emad-disconnect");
    }
  }

  static styles = css`
    :host {
      display: block;
    }
    .head {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .head ha-svg-icon {
      --mdc-icon-size: 32px;
    }
    .ok {
      color: var(--success-color, var(--primary-color));
    }
    h2 {
      margin: 0;
      font-size: var(--ha-font-size-2xl, 24px);
      font-weight: var(--ha-font-weight-medium, 500);
    }
    dl {
      display: grid;
      grid-template-columns: max-content 1fr;
      gap: 6px 16px;
      margin: 16px 0;
    }
    dt {
      color: var(--secondary-text-color);
    }
    dd {
      margin: 0;
      overflow-wrap: anywhere;
    }
    ha-alert {
      display: block;
      margin-bottom: 12px;
    }
    .actions {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
      flex-wrap: wrap;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "emad-connect-status": EmadConnectStatus;
  }
}
