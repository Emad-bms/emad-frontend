// Emad connect panel (additive, doc 19 §3.2 `previewing`): the confirmation card — building,
// organisation, cloud host (trusted / not on the trusted list with the owner-only override), expiry.
import { mdiCheckCircle, mdiShieldAlert } from "@mdi/js";
import type { TemplateResult } from "lit";
import { css, html, LitElement, nothing } from "lit";
import { customElement, property, state } from "lit/decorators";
import { formatDateTime } from "../../common/datetime/format_date_time";
import { fireEvent } from "../../common/dom/fire_event";
import type { LocalizeFunc } from "../../common/translations/localize";
import "../../components/ha-alert";
import "../../components/ha-button";
import "../../components/ha-checkbox";
import "../../components/ha-formfield";
import "../../components/ha-svg-icon";
import type { HomeAssistant } from "../../types";
import type { EmadPreviewResult } from "./emad-connect-types";

@customElement("emad-connect-preview-card")
export class EmadConnectPreviewCard extends LitElement {
  @property({ attribute: false }) public hass!: HomeAssistant;

  @property({ attribute: false }) public localize!: LocalizeFunc<string>;

  @property({ attribute: false }) public preview!: EmadPreviewResult;

  @property({ type: Boolean }) public busy = false;

  @property() public error?: string;

  @state() private _acceptHost = false;

  protected render(): TemplateResult {
    const t = (key: string, args?: Record<string, string | number>) =>
      this.localize(`ui.panel.emad-connect.${key}`, args);
    const preview = this.preview;
    const trusted = preview.hostTrusted !== false;
    const isOwner = !!this.hass.user?.is_owner;
    const canConnect =
      !this.busy &&
      (trusted || (this._acceptHost && isOwner)) &&
      !!preview.buildingName;
    const expires = preview.expiresAt
      ? formatDateTime(
          new Date(preview.expiresAt),
          this.hass.locale,
          this.hass.config
        )
      : "";
    return html`
      <div class="head">
        <ha-svg-icon
          class=${trusted ? "ok" : "warn"}
          .path=${trusted ? mdiCheckCircle : mdiShieldAlert}
        ></ha-svg-icon>
        <div>
          <div class="building">
            ${preview.buildingName ?? "…"}
            ${preview.organizationName ? html`<span class="org">· ${preview.organizationName}</span>` : nothing}
          </div>
          <div class="line">
            ${t("preview.cloud")}: ${preview.apiHost}
            (${trusted ? t("preview.trusted") : t("preview.untrusted")})
          </div>
          ${expires ? html`<div class="line">${t("preview.valid_until", { expires })}</div>` : nothing}
          ${preview.kind === "code" ? html`<div class="line">${t("preview.bare_code")}</div>` : nothing}
        </div>
      </div>
      ${
        !trusted
          ? html`<ha-alert alert-type="warning"
                >${t("error.host_not_allowed")}</ha-alert
              >
              ${
                isOwner
                  ? html`<ha-formfield .label=${t("preview.accept_host")}>
                      <ha-checkbox
                        .checked=${this._acceptHost}
                        @change=${this._toggleAccept}
                      ></ha-checkbox>
                    </ha-formfield>`
                  : html`<p class="owner">${t("error.owner_required")}</p>`
              }`
          : nothing
      }
      ${
        this.error
          ? html`<ha-alert alert-type="error"
              >${t(`error.${this.error}`) || this.error}</ha-alert
            >`
          : nothing
      }
      <div class="actions">
        <ha-button
          appearance="plain"
          variant="neutral"
          .disabled=${this.busy}
          @click=${this._cancel}
        >
          ${t("preview.cancel")}
        </ha-button>
        <ha-button
          variant="brand"
          appearance="filled"
          .loading=${this.busy}
          .disabled=${!canConnect}
          @click=${this._connect}
        >
          ${t("preview.connect")}
        </ha-button>
      </div>
    `;
  }

  private _toggleAccept(ev: Event): void {
    this._acceptHost = (ev.target as HTMLInputElement).checked;
  }

  private _cancel(): void {
    fireEvent(this, "emad-cancel");
  }

  private _connect(): void {
    fireEvent(this, "emad-connect", { acceptHost: this._acceptHost });
  }

  static styles = css`
    :host {
      display: block;
    }
    .head {
      display: flex;
      gap: 16px;
      align-items: flex-start;
    }
    ha-svg-icon {
      --mdc-icon-size: 32px;
      flex-shrink: 0;
    }
    ha-svg-icon.ok {
      color: var(--success-color, var(--primary-color));
    }
    ha-svg-icon.warn {
      color: var(--warning-color);
    }
    .building {
      font-size: var(--ha-font-size-xl, 20px);
      font-weight: var(--ha-font-weight-medium, 500);
    }
    .org {
      color: var(--secondary-text-color);
      font-weight: var(--ha-font-weight-normal, 400);
    }
    .line {
      color: var(--secondary-text-color);
      margin-top: 4px;
    }
    .owner {
      color: var(--secondary-text-color);
      font-size: var(--ha-font-size-s, 12px);
    }
    ha-alert,
    ha-formfield {
      display: block;
      margin-top: 12px;
    }
    .actions {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
      margin-top: 16px;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "emad-connect-preview-card": EmadConnectPreviewCard;
  }
}
