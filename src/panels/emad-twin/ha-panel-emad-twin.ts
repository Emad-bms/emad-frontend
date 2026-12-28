// Emad emad-twin panel shell (additive, doc 13 §4.2, doc 14 §5.2; PLAN.md P5-08): loads the vendored
// `<emad-twin-viewer>` bundle from /static/emad/ through the shared loader (src/emad/twin/load-embed.ts —
// content-hashed names from the build's manifest, imported at build time so the HA static cache can never
// serve a stale file), adopts its stylesheet in this panel's shadow root, and mounts the element in light
// DOM with `hass` + `panel.config` (the `twin` block emad_bms registers once a revision is complete on
// disk). Until then it shows the syncing card. The overview card (src/emad/cards) is the same element in
// its `card` layout.
import type { PropertyValues, TemplateResult } from "lit";
import { css, html, LitElement, nothing } from "lit";
import { customElement, property, query, state } from "lit/decorators";
import { mdiCubeOutline } from "@mdi/js";
import type { LocalizeFunc } from "../../common/translations/localize";
import { computeRTLDirection } from "../../common/util/compute_rtl";
import "../../components/ha-card";
import "../../components/ha-spinner";
import "../../components/ha-svg-icon";
import type { HomeAssistant, PanelInfo, Route } from "../../types";
import {
  embedStylesheetHref,
  loadEmbed,
  type EmadTwinPanelConfig,
  type EmadTwinViewerElement,
} from "../../emad/twin/load-embed";

@customElement("ha-panel-emad-twin")
export class HaPanelEmadTwin extends LitElement {
  @property({ attribute: false }) public hass!: HomeAssistant;

  @property({ type: Boolean, reflect: true }) public narrow = false;

  @property({ attribute: false }) public route!: Route;

  @property({ attribute: false }) public panel!: PanelInfo<EmadTwinPanelConfig>;

  @state() private _embedReady = false;

  @state() private _embedError?: string;

  @state() private _translationsReady = false;

  @query("emad-twin-viewer") private _viewer?: EmadTwinViewerElement;

  public connectedCallback(): void {
    super.connectedCallback();
    this._ensureTranslations();
    loadEmbed()
      .then(() => {
        this._embedReady = true;
      })
      .catch((error: unknown) => {
        this._embedError = String(error);
      });
  }

  private async _ensureTranslations(): Promise<void> {
    if (!this.hass) {
      return;
    }
    await this.hass.loadFragmentTranslation("emad-twin");
    this._translationsReady = true;
  }

  protected updated(changedProps: PropertyValues): void {
    super.updated(changedProps);
    const viewer = this._viewer;
    if (!viewer) {
      return;
    }
    if (changedProps.has("hass")) {
      viewer.hass = this.hass;
    }
    if (changedProps.has("panel") || changedProps.has("_embedReady")) {
      viewer.panelConfig = this.panel?.config ?? null;
    }
  }

  private _localize(
    key: string,
    values?: Record<string, string | number>
  ): string {
    const localize = this.hass?.localize as unknown as LocalizeFunc<string>;
    return (localize?.(`ui.panel.emad-twin.${key}`, values) as string) || key;
  }

  protected render(): TemplateResult {
    const dir = computeRTLDirection(this.hass) as "ltr" | "rtl";
    const twin = this.panel?.config?.twin;
    const synced = Boolean(twin?.synced && twin.revision != null);
    // `hass` and `panelConfig` are set as properties (not attributes) on every hass change.
    return html`
      <link rel="stylesheet" href=${embedStylesheetHref()} />
      <div class="shell" dir=${dir}>
        ${
          !synced || !this._embedReady
            ? this._renderState(synced, dir)
            : nothing
        }
        ${
          synced && this._embedReady
            ? html`<emad-twin-viewer
                .hass=${this.hass}
                .panelConfig=${this.panel?.config ?? null}
                dir=${dir}
              ></emad-twin-viewer>`
            : nothing
        }
      </div>
    `;
  }

  private _renderState(synced: boolean, dir: "ltr" | "rtl"): TemplateResult {
    const twin = this.panel?.config?.twin;
    const title = this._translationsReady ? this._localize("title") : "Twin";
    let body: TemplateResult;
    if (this._embedError) {
      body = html`<p class="error">
        ${this._localize("embed_failed")} <code>${this._embedError}</code>
      </p>`;
    } else if (!synced) {
      body = html`<ha-spinner size="small"></ha-spinner>
        <p>${this._localize("syncing")}</p>`;
    } else {
      body = html`<ha-spinner size="small"></ha-spinner>
        <p>${this._localize("loading")}</p>`;
    }
    return html`
      <div class="content" dir=${dir}>
        <ha-card outlined .header=${title}>
          <div class="card-content">
            <ha-svg-icon .path=${mdiCubeOutline}></ha-svg-icon>
            <div class="text">
              ${body}
              ${
                twin?.stale
                  ? html`<p class="stale">
                      ${this._localize("stale", { revision: twin.cloudRevision ?? "" })}
                    </p>`
                  : nothing
              }
            </div>
          </div>
        </ha-card>
      </div>
    `;
  }

  static styles = css`
    :host {
      display: block;
      height: 100%;
      overflow: hidden;
    }
    .shell {
      height: 100%;
      min-height: 100%;
    }
    emad-twin-viewer {
      display: block;
      height: 100%;
    }
    .content {
      max-width: 640px;
      margin: 24px auto;
      padding: 0 16px;
    }
    .card-content {
      display: flex;
      align-items: center;
      gap: 16px;
      color: var(--secondary-text-color);
    }
    .text p {
      margin: 0 0 4px;
    }
    .stale,
    .error {
      color: var(--warning-color, #ff9f1c);
    }
    ha-svg-icon {
      --mdc-icon-size: 40px;
      color: var(--primary-color);
      flex: none;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "ha-panel-emad-twin": HaPanelEmadTwin;
  }
}
