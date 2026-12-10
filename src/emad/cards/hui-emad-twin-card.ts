// Emad overview card (additive, doc 13 §4.2; doc 14 §5.3): `type: emad-twin` — the digital twin as
// a dashboard tile. Mounts the vendored `<emad-twin-viewer layout="card">` (the building model,
// the floor stack and the controller column of the twin console, sized by the grid cell) with
// `hass` and the twin block `emad_bms` registers on the emad-twin panel, and turns the viewer's
// "open the full twin" event into a navigation to `/emad-twin` with the floor + selection kept.
// The home-overview strategy places it as the first section once a twin revision is synced;
// it is also a regular card for any dashboard (`type: emad-twin`, optional `title`, `rows`).
import { mdiArrowExpand, mdiCubeOutline } from "@mdi/js";
import type { PropertyValues } from "lit";
import { css, html, LitElement, nothing } from "lit";
import { customElement, property, query, state } from "lit/decorators";
import { navigate } from "../../common/navigate";
import { computeRTLDirection } from "../../common/util/compute_rtl";
import "../../components/ha-card";
import "../../components/ha-icon-button";
import "../../components/ha-spinner";
import "../../components/ha-svg-icon";
import type { LovelaceCardConfig } from "../../data/lovelace/config/card";
import type {
  LovelaceCard,
  LovelaceGridOptions,
} from "../../panels/lovelace/types";
import type { HomeAssistant } from "../../types";
import type { LocalizeFunc } from "../../common/translations/localize";
import {
  embedStylesheetHref,
  loadEmbed,
  twinIsSynced,
  twinPanelConfig,
  twinPanelHref,
  type EmadTwinOpenDetail,
  type EmadTwinViewerElement,
} from "../twin/load-embed";

export interface EmadTwinCardConfig extends LovelaceCardConfig {
  type: "emad-twin";
  /** Card header; omitted by default because the strategy's heading card names the section. */
  title?: string;
  /**
   * Fixed grid rows (56px each). Unset — the default — the card is auto-height
   * and the tile sizes itself from the width it gets (embed.css: a clamp on the
   * container width, taller when it stacks on phone widths).
   */
  rows?: number;
}

const MIN_ROWS = 5;

@customElement("hui-emad-twin-card")
export class HuiEmadTwinCard extends LitElement implements LovelaceCard {
  public static getStubConfig(): EmadTwinCardConfig {
    return { type: "emad-twin" };
  }

  @property({ attribute: false }) public hass?: HomeAssistant;

  @property({ attribute: false }) public layout?: string;

  @property({ type: Boolean }) public preview = false;

  @state() private _config?: EmadTwinCardConfig;

  @state() private _embedReady = false;

  @state() private _embedError?: string;

  @query("emad-twin-viewer") private _viewer?: EmadTwinViewerElement;

  public getCardSize(): number {
    return this._rows() ?? 8;
  }

  public getGridOptions(): LovelaceGridOptions {
    const rows = this._rows();
    return {
      columns: "full",
      rows: rows ?? "auto",
      min_columns: 6,
      ...(rows ? { min_rows: MIN_ROWS } : {}),
    };
  }

  public setConfig(config: EmadTwinCardConfig): void {
    this._config = config;
  }

  public connectedCallback(): void {
    super.connectedCallback();
    loadEmbed()
      .then(() => {
        this._embedReady = true;
      })
      .catch((error: unknown) => {
        this._embedError = String(error);
      });
  }

  protected updated(changedProps: PropertyValues): void {
    super.updated(changedProps);
    const viewer = this._viewer;
    if (!viewer || !this.hass) {
      return;
    }
    // `hass` is a new object on every state change; the viewer memoises its
    // data source per connection, so pushing it each time is the contract.
    if (changedProps.has("hass")) {
      viewer.hass = this.hass;
      viewer.panelConfig = twinPanelConfig(this.hass);
    }
    if (changedProps.has("_embedReady")) {
      viewer.panelConfig = twinPanelConfig(this.hass);
    }
  }

  /** A configured fixed height in grid rows, or undefined for the auto-height tile. */
  private _rows(): number | undefined {
    const rows = Number(this._config?.rows);
    return Number.isFinite(rows) && rows >= MIN_ROWS
      ? Math.round(rows)
      : undefined;
  }

  private _localize(key: string): string {
    // The Emad strings live in src/translations/emad/, outside the generated key union.
    const localize = this.hass?.localize as unknown as
      LocalizeFunc<string> | undefined;
    return localize?.(`ui.panel.lovelace.cards.emad_twin.${key}`) || key;
  }

  private _openFull(detail?: Partial<EmadTwinOpenDetail>): void {
    navigate(twinPanelHref(detail));
  }

  private _openFullFromHeader = (): void => {
    this._openFull();
  };

  private _handleViewerOpen = (ev: Event): void => {
    ev.stopPropagation();
    this._openFull((ev as CustomEvent<EmadTwinOpenDetail>).detail);
  };

  protected render() {
    if (!this._config || !this.hass) {
      return nothing;
    }
    const dir = computeRTLDirection(this.hass) as "ltr" | "rtl";
    const config = twinPanelConfig(this.hass);
    const synced = twinIsSynced(config);
    const buildingName = config?.twin?.building?.name ?? "";
    const showViewer = synced && this._embedReady && !this._embedError;
    // `fill`: a configured `rows:` gives the grid cell a fixed height and the
    // tile fills it; otherwise the tile is auto-height and sizes itself.
    const fill = this._rows() !== undefined;

    return html`
      <link rel="stylesheet" href=${embedStylesheetHref()} />
      <ha-card dir=${dir} class=${fill ? "fill" : ""}>
        ${
          this._config.title
            ? html`
                <div class="header">
                  <ha-svg-icon .path=${mdiCubeOutline}></ha-svg-icon>
                  <span class="title">${this._config.title}</span>
                  ${
                    buildingName
                      ? html`<span class="building">${buildingName}</span>`
                      : nothing
                  }
                  ${
                    synced
                      ? html`<ha-icon-button
                          .path=${mdiArrowExpand}
                          .label=${this._localize("open")}
                          @click=${this._openFullFromHeader}
                        ></ha-icon-button>`
                      : nothing
                  }
                </div>
              `
            : nothing
        }
        <div class="stage" @emad-twin-open=${this._handleViewerOpen}>
          ${
            showViewer
              ? html`<emad-twin-viewer
                  layout="card"
                  dir=${dir}
                  .hass=${this.hass}
                  .panelConfig=${config}
                ></emad-twin-viewer>`
              : this._renderState(synced, config?.twin?.stale)
          }
        </div>
      </ha-card>
    `;
  }

  private _renderState(synced: boolean, stale?: boolean) {
    let body;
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
      <div class="state">
        <ha-svg-icon .path=${mdiCubeOutline}></ha-svg-icon>
        <div class="text">
          ${body}
          ${stale ? html`<p class="stale">${this._localize("stale")}</p>` : nothing}
        </div>
      </div>
    `;
  }

  static styles = css`
    :host {
      display: block;
      height: 100%;
      /* the tile reads its own width (container query units) from here — see embed.css */
      container-type: inline-size;
    }
    ha-card {
      display: flex;
      flex-direction: column;
      height: auto;
      width: 100%;
      overflow: hidden;
    }
    ha-card.fill {
      height: 100%;
    }
    ha-card.fill .stage {
      --emad-twin-card-height: 100%;
    }
    .header {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 8px 8px 8px 16px;
      border-bottom: 1px solid var(--divider-color);
      color: var(--primary-text-color);
    }
    .header ha-svg-icon {
      --mdc-icon-size: 22px;
      color: var(--primary-color);
      flex: none;
    }
    .header .title {
      font-size: var(--ha-font-size-l, 16px);
      font-weight: var(--ha-font-weight-medium, 500);
      white-space: nowrap;
    }
    .header .building {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      color: var(--secondary-text-color);
      font-size: var(--ha-font-size-m, 14px);
    }
    .header ha-icon-button {
      margin-inline-start: auto;
      flex: none;
    }
    .stage {
      position: relative;
      flex: 1;
      min-height: 0;
      display: flex;
      flex-direction: column;
    }
    /* The viewer's own rule (embed.css, higher specificity) sets the tile height; it must
       not be a "flex: 1" (= 1 1 0%) item here: ha-card and .stage are auto-height in the
       default (no rows:) mode, a 0% basis in an indefinite column resolves to content, and
       the tile then grows to its whole device list instead of the height rule. (No backticks
       in this comment: it lives inside the css template literal.) */
    emad-twin-viewer {
      display: block;
      flex: 0 0 auto;
      min-height: 0;
    }
    .state {
      display: flex;
      align-items: center;
      gap: 16px;
      margin: auto;
      padding: 24px;
      min-height: 160px;
      max-width: 520px;
      box-sizing: border-box;
      color: var(--secondary-text-color);
    }
    .state ha-svg-icon {
      --mdc-icon-size: 40px;
      color: var(--primary-color);
      flex: none;
    }
    .text p {
      margin: 0 0 4px;
    }
    .stale,
    .error {
      color: var(--warning-color, #ff9f1c);
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "hui-emad-twin-card": HuiEmadTwinCard;
  }
}
