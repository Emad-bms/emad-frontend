// Emad connect panel (additive, doc 19 §3.2 `unenrolled`): the paste field, the optional QR scan
// and the Check link button. All the work happens in the shell through emad_bms/link/preview.
import { mdiQrcodeScan } from "@mdi/js";
import type { TemplateResult } from "lit";
import { css, html, LitElement, nothing } from "lit";
import { customElement, property, query, state } from "lit/decorators";
import { fireEvent } from "../../common/dom/fire_event";
import type { LocalizeFunc } from "../../common/translations/localize";
import "../../components/ha-alert";
import "../../components/ha-button";
import "../../components/ha-svg-icon";
import "../../components/input/ha-input";
import { qrScanSupported, scanQr, type QrScanHandle } from "../../emad/qr/scan";

@customElement("emad-connect-link-form")
export class EmadConnectLinkForm extends LitElement {
  @property({ attribute: false }) public localize!: LocalizeFunc<string>;

  @property({ type: Boolean }) public busy = false;

  @property() public error?: string;

  @property({ attribute: false }) public value = "";

  @state() private _scanning = false;

  @state() private _scanError?: string;

  @query("video") private _video?: HTMLVideoElement;

  private _scan?: QrScanHandle;

  public disconnectedCallback(): void {
    super.disconnectedCallback();
    this._stopScan();
  }

  protected render(): TemplateResult {
    const t = (key: string, args?: Record<string, string | number>) =>
      this.localize(`ui.panel.emad-connect.${key}`, args);
    return html`
      <h2>${t("unenrolled.header")}</h2>
      <p>${t("unenrolled.intro")}</p>
      <div class="row">
        <ha-input
          appearance="outlined"
          .label=${t("unenrolled.field")}
          .value=${this.value}
          placeholder="https://emad-app.online/connect-site#v=1&c=XXXX-XXXX-XX&api=…&b=…"
          autocomplete="off"
          spellcheck="false"
          .disabled=${this.busy}
          @input=${this._input}
          @change=${this._input}
          @keydown=${this._keydown}
        ></ha-input>
        ${
          qrScanSupported()
            ? html`<ha-button
                appearance="plain"
                variant="neutral"
                .disabled=${this.busy}
                @click=${this._toggleScan}
              >
                <ha-svg-icon slot="start" .path=${mdiQrcodeScan}></ha-svg-icon>
                ${t("unenrolled.scan")}
              </ha-button>`
            : nothing
        }
      </div>
      ${
        this._scanning
          ? html`<div class="scanner">
              <video playsinline muted></video>
              <p>${t("unenrolled.scan_hint")}</p>
            </div>`
          : nothing
      }
      ${
        this._scanError
          ? html`<ha-alert alert-type="warning">${this._scanError}</ha-alert>`
          : nothing
      }
      ${
        this.error
          ? html`<ha-alert alert-type="error">
              ${t(`error.${this.error}`) || this.error}
            </ha-alert>`
          : nothing
      }
      <div class="actions">
        <ha-button
          variant="brand"
          appearance="accent"
          .loading=${this.busy}
          .disabled=${this.busy || !this.value.trim()}
          @click=${this._check}
        >
          ${this.busy ? t("unenrolled.checking") : t("unenrolled.check")}
        </ha-button>
      </div>
      <p class="hint">${t("unenrolled.hint")}</p>
    `;
  }

  private _input(ev: Event): void {
    // ha-input wraps a Web Awesome input: the host's value lags the event, read the native input.
    const native = ev.composedPath()[0] as HTMLInputElement | undefined;
    this.value = native?.value ?? (ev.target as HTMLInputElement).value ?? "";
  }

  private _keydown(ev: KeyboardEvent): void {
    if (ev.key === "Enter" && this.value.trim() && !this.busy) {
      this._check();
    }
  }

  private _check(): void {
    fireEvent(this, "emad-preview", {
      input: this.value.trim(),
      acceptHost: false,
    });
  }

  private async _toggleScan(): Promise<void> {
    if (this._scanning) {
      this._stopScan();
      return;
    }
    this._scanError = undefined;
    this._scanning = true;
    await this.updateComplete;
    if (!this._video) {
      this._scanning = false;
      return;
    }
    this._scan = await scanQr(
      this._video,
      (text) => {
        this.value = text;
        this._scanning = false;
        this._check();
      },
      (code) => {
        if (code !== "stopped") {
          this._scanError =
            code === "unsupported"
              ? this.localize(
                  "ui.panel.emad-connect.unenrolled.scan_unsupported"
                )
              : this.localize("ui.panel.emad-connect.error.cannot_connect");
        }
        this._scanning = false;
      }
    );
  }

  private _stopScan(): void {
    this._scan?.stop();
    this._scan = undefined;
    this._scanning = false;
  }

  static styles = css`
    :host {
      display: block;
    }
    h2 {
      margin: 0 0 12px;
      font-size: var(--ha-font-size-xl, 20px);
      font-weight: 550;
      letter-spacing: -0.03em;
      line-height: 1.3;
    }
    p {
      margin: 0 0 16px;
      color: var(--secondary-text-color);
      font-size: 13px;
      line-height: 1.6;
    }
    .row {
      display: flex;
      gap: 12px;
      align-items: flex-start;
      flex-wrap: wrap;
    }
    .row ha-input {
      flex: 1 1 320px;
    }
    .scanner video {
      width: 100%;
      max-width: 420px;
      border-radius: var(--ha-card-border-radius, 12px);
      background: #000;
    }
    .actions {
      display: flex;
      justify-content: stretch;
      margin-top: 16px;
    }
    .actions ha-button {
      inline-size: 100%;
      --ha-button-border-radius: 4px;
      --wa-border-radius-m: 4px;
      --wa-color-brand-fill-loud: #69e1b7;
      --wa-color-brand-on-loud: #181715;
    }
    .row ha-input {
      min-inline-size: 0;
      --ha-border-radius-md: 5px;
      --wa-border-radius-m: 5px;
    }
    .row ha-input::part(input) {
      direction: ltr;
      text-align: start;
    }
    .hint {
      margin-top: 16px;
      font-size: 11px;
      line-height: 1.6;
      margin-bottom: 0;
    }
    ha-alert {
      display: block;
      margin-top: 12px;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "emad-connect-link-form": EmadConnectLinkForm;
  }
}
