// Emad connect panel shell (additive, doc 19 §3.2, §3.4 LK-FE3): subscribes to emad_bms/link/status
// and renders one of the panel states — unenrolled → previewing → connecting → connected /
// cloud_unreachable / reauth_required / twin_syncing. Every call goes through hass.callWS.
import {
  mdiApps,
  mdiArrowTopRight,
  mdiCloudOutline,
  mdiCogOutline,
  mdiLanConnect,
  mdiLightningBoltOutline,
  mdiPuzzleOutline,
  mdiServerNetwork,
} from "@mdi/js";
import type { UnsubscribeFunc } from "home-assistant-js-websocket";
import type { PropertyValues, TemplateResult } from "lit";
import { html, LitElement, nothing } from "lit";
import { customElement, property, state } from "lit/decorators";
import type { LocalizeFunc } from "../../common/translations/localize";
import { computeRTLDirection } from "../../common/util/compute_rtl";
import "../../components/ha-logo-svg";
import "../../components/ha-spinner";
import "../../components/ha-svg-icon";
import "../../layouts/hass-subpage";
import type { HomeAssistant, PanelInfo, Route } from "../../types";
import "./emad-connect-link-form";
import "./emad-connect-preview-card";
import "./emad-connect-status";
import "./emad-isometric-scene";
import { emadControllerStyles } from "./emad-controller-styles";
import { summarizeController } from "./emad-controller-summary";
import {
  type EmadLinkSnapshot,
  type EmadPreviewResult,
  type EmadRedeemResult,
  WS_DISCONNECT,
  WS_PREVIEW,
  WS_REDEEM,
  WS_STATUS,
} from "./emad-connect-types";

type Phase = "idle" | "previewing" | "connecting";

const CONNECT_TIMEOUT_MS = 30_000;

@customElement("ha-panel-emad-connect")
export class HaPanelEmadConnect extends LitElement {
  @property({ attribute: false }) public hass!: HomeAssistant;

  @property({ type: Boolean, reflect: true }) public narrow = false;

  @property({ attribute: false }) public route!: Route;

  @property({ attribute: false }) public panel!: PanelInfo;

  @state() private _snapshot?: EmadLinkSnapshot;

  @state() private _phase: Phase = "idle";

  @state() private _input = "";

  @state() private _preview?: EmadPreviewResult;

  @state() private _busy = false;

  @state() private _error?: string;

  @state() private _translationsReady = false;

  private _unsub?: UnsubscribeFunc | Promise<UnsubscribeFunc>;

  private _connectTimer?: number;

  public connectedCallback(): void {
    super.connectedCallback();
    this._ensureTranslations();
    this._subscribe();
    this._prefillFromHash();
  }

  /**
   * `/emad-connect#v=1&c=…&api=…&b=…` (doc 19 §2.6 "Open on my site controller"):
   * the connect-site page hands the link over in the URL fragment, so pre-fill
   * the paste field with a full link the parser accepts and scrub the fragment
   * from the address bar. Additive; nothing is sent anywhere until Check link.
   */
  private _prefillFromHash(): void {
    const fragment = window.location.hash.replace(/^#/, "");
    if (!fragment || this._input) {
      return;
    }
    const params = new URLSearchParams(fragment);
    if (!params.get("v") || !params.get("c")) {
      return;
    }
    this._input = `https://emad-app.online/connect-site#${fragment}`;
    window.history.replaceState(
      window.history.state,
      "",
      window.location.pathname + window.location.search
    );
  }

  public disconnectedCallback(): void {
    super.disconnectedCallback();
    this._unsubscribe();
    if (this._connectTimer) {
      window.clearTimeout(this._connectTimer);
    }
  }

  protected updated(changedProps: PropertyValues): void {
    super.updated(changedProps);
    if (changedProps.has("hass") && !this._unsub && this.hass) {
      this._subscribe();
    }
  }

  private async _ensureTranslations(): Promise<void> {
    if (!this.hass) {
      return;
    }
    await this.hass.loadFragmentTranslation("emad-connect");
    this._translationsReady = true;
  }

  private _subscribe(): void {
    if (this._unsub || !this.hass?.connection) {
      return;
    }
    this._unsub = this.hass.connection.subscribeMessage<EmadLinkSnapshot>(
      (snapshot) => {
        this._snapshot = snapshot;
        if (
          this._phase === "connecting" &&
          ["connected", "twin_syncing"].includes(snapshot.state)
        ) {
          this._finishConnecting();
        }
        if (snapshot.state === "unenrolled" && this._phase === "connecting") {
          // the entry vanished while we waited (e.g. removed on another screen)
          this._finishConnecting();
        }
      },
      { type: WS_STATUS }
    );
  }

  private _unsubscribe(): void {
    if (!this._unsub) {
      return;
    }
    const unsub = this._unsub;
    this._unsub = undefined;
    Promise.resolve(unsub)
      .then((fn) => fn())
      .catch(() => undefined);
  }

  private _finishConnecting(): void {
    this._phase = "idle";
    this._busy = false;
    this._preview = undefined;
    this._input = "";
    if (this._connectTimer) {
      window.clearTimeout(this._connectTimer);
      this._connectTimer = undefined;
    }
  }

  private get _localize(): LocalizeFunc<string> {
    // The Emad key trees live in src/translations/emad and are not part of the generated LocalizeKeys union.
    return this.hass.localize as unknown as LocalizeFunc<string>;
  }

  protected render(): TemplateResult {
    const t = (key: string, args?: Record<string, string | number>) =>
      this._localize(`ui.panel.emad-connect.${key}`, args);
    const snapshot = this._snapshot;
    const enrolled = !!snapshot?.entryId && snapshot.state !== "unenrolled";
    const summary = summarizeController(this.hass.states, this.hass.entities, this.hass.devices, snapshot);
    const localReady = this.hass.connected;
    const number = (value: number) =>
      new Intl.NumberFormat(this.hass.locale.language).format(value);
    const hacsPanel = this.hass.panels?.hacs;
    const tools = [
      {
        icon: mdiPuzzleOutline,
        title: "integrations",
        description: "integrations_description",
        href: "/config/integrations/dashboard",
      },
      {
        icon: mdiLightningBoltOutline,
        title: "automations",
        description: "automations_description",
        href: "/config/automation/dashboard",
      },
      {
        icon: mdiServerNetwork,
        title: "extensions",
        description: hacsPanel ? "extensions_description" : "extensions_setup",
        href: hacsPanel
          ? `/${hacsPanel.url_path}`
          : "/config/integrations/dashboard",
      },
      {
        icon: mdiApps,
        title: "apps",
        description: this.hass.config.components.includes("hassio")
          ? "apps_description"
          : "apps_haos",
        href: "/config/apps",
      },
    ];
    return html`
      <hass-subpage
        .hass=${this.hass}
        .narrow=${this.narrow}
        main-page
        .header=${t("dashboard.overview")}
        dir=${computeRTLDirection(this.hass)}
      >
        <div class="content" dir=${computeRTLDirection(this.hass)}>
          <header class="topbar">
            <div class="identity">
              <div class="logo-frame" aria-hidden="true">
                <ha-logo-svg></ha-logo-svg>
              </div>
              <div>
                <div class="identity-title">${t("product")}</div>
                <div class="identity-subtitle">
                  ${t("dashboard.workspace_label")}
                </div>
              </div>
            </div>
            <div class="top-actions">
              <div class="status-chip" role="status">
                <span class="status-dot ${localReady ? "" : "offline"}"></span>
                ${t(localReady ? "dashboard.controller_online" : "dashboard.controller_reconnecting")}
              </div>
              <a
                class="settings-link"
                href="/config"
                aria-label=${t("dashboard.settings")}
              >
                <ha-svg-icon .path=${mdiCogOutline}></ha-svg-icon>
              </a>
            </div>
          </header>
          <section class="hero iso-panel" aria-labelledby="emad-site-heading">
            <div class="panel-face">
              <div class="hero-copy">
                <p class="eyebrow">${t("dashboard.overview")}</p>
                <h1 id="emad-site-heading">
                  ${enrolled && snapshot?.building?.name ? snapshot.building.name : t("dashboard.hero_title")}
                  <span
                    >${t(enrolled ? "dashboard.hero_connected" : "dashboard.hero_accent")}</span
                  >
                </h1>
                <p class="hero-description">
                  ${t(enrolled ? "dashboard.connected_description" : "dashboard.hero_description")}
                </p>
                <a
                  class="hero-link"
                  href=${this.hass.panels?.["emad-twin"] ? "/emad-twin" : "/home"}
                >
                  ${t(this.hass.panels?.["emad-twin"] ? "dashboard.open_twin" : "dashboard.open_overview")}
                  <ha-svg-icon .path=${mdiArrowTopRight}></ha-svg-icon>
                </a>
              </div>
              <emad-isometric-scene></emad-isometric-scene>
              <div class="hero-note">
                <ha-svg-icon .path=${mdiLanConnect}></ha-svg-icon
                >${t("dashboard.local_first")}
              </div>
            </div>
          </section>
          <section class="metrics" aria-label=${t("dashboard.metrics")}>
            <div class="metric featured iso-panel">
              <div class="panel-face">
                <div class="metric-heading">
                  <ha-svg-icon .path=${mdiLanConnect}></ha-svg-icon
                  >${t("dashboard.local_control")}
                </div>
                <div class="metric-value">
                  ${t(localReady ? "dashboard.ready" : "dashboard.reconnecting")}
                </div>
                <div class="metric-detail">
                  ${t("dashboard.on_this_controller")}
                </div>
              </div>
            </div>
            <div class="metric iso-panel">
              <div class="panel-face">
                <div class="metric-heading">
                  <ha-svg-icon .path=${mdiPuzzleOutline}></ha-svg-icon
                  >${t("dashboard.devices")}
                </div>
                <div class="metric-value">${number(summary.deviceCount)}</div>
                <div class="metric-detail">
                  ${t("dashboard.devices_description")}
                </div>
              </div>
            </div>
            <div class="metric iso-panel">
              <div class="panel-face">
                <div class="metric-heading">
                  <ha-svg-icon .path=${mdiLightningBoltOutline}></ha-svg-icon
                  >${t("dashboard.automations")}
                </div>
                <div class="metric-value">
                  ${number(summary.activeAutomations)}
                </div>
                <div class="metric-detail">
                  ${t("dashboard.automations_count", { count: number(summary.automationCount) })}
                </div>
              </div>
            </div>
            <div class="metric iso-panel">
              <div class="panel-face">
                <div class="metric-heading">
                  <ha-svg-icon .path=${mdiCloudOutline}></ha-svg-icon
                  >${t("dashboard.cloud_link")}
                </div>
                <div class="metric-value">
                  ${t(`dashboard.cloud_state.${summary.cloudState}`)}
                </div>
                <div class="metric-detail">
                  ${t("dashboard.cloud_description")}
                </div>
              </div>
            </div>
          </section>
          <div class="workspace">
            <section
              class="connection-section"
              aria-label=${t("dashboard.building_connection")}
            >
              <div class="section-heading">
                <h2>${t("dashboard.building_connection")}</h2>
                <span class="section-index" aria-hidden="true">01 /</span>
              </div>
              <div class="connection-card iso-panel">
                <div class="panel-face">
                  ${this._renderBody(snapshot, enrolled)}
                </div>
              </div>
            </section>
            <section aria-label=${t("dashboard.your_workspace")}>
              <div class="section-heading">
                <h2>${t("dashboard.your_workspace")}</h2>
                <span class="section-index" aria-hidden="true">02 /</span>
              </div>
              <div class="tools">
                ${tools.map(
                  (tool) => html`
                    <a class="tool iso-panel" href=${tool.href}>
                      <div class="panel-face">
                        <div class="tool-content">
                          <span class="tool-icon"
                            ><ha-svg-icon .path=${tool.icon}></ha-svg-icon
                          ></span>
                          <span class="tool-text"
                            ><span class="tool-title"
                              >${t(`dashboard.${tool.title}`)}</span
                            ><span class="tool-description"
                              >${t(`dashboard.${tool.description}`)}</span
                            ></span
                          >
                          <ha-svg-icon
                            class="tool-arrow"
                            .path=${mdiArrowTopRight}
                          ></ha-svg-icon>
                        </div>
                      </div>
                    </a>
                  `
                )}
              </div>
            </section>
          </div>
          <footer class="footer">
            <span class="footer-brand"
              ><ha-logo-svg aria-hidden="true"></ha-logo-svg
              >${t("dashboard.footer")}</span
            >
            <span
              >${t("dashboard.version", { version: snapshot?.versions?.image || this.hass.config.version })}</span
            >
          </footer>
        </div>
      </hass-subpage>
    `;
  }

  private _renderBody(
    snapshot: EmadLinkSnapshot | undefined,
    enrolled: boolean
  ): TemplateResult {
    const t = (key: string, args?: Record<string, string | number>) =>
      this._localize(`ui.panel.emad-connect.${key}`, args);
    if (!snapshot || !this._translationsReady) {
      return html`<div class="center"><ha-spinner></ha-spinner></div>`;
    }
    if (this._phase === "connecting") {
      return html`
        <h2>${t("connecting.header")}</h2>
        <ol class="steps">
          <li class="done">${t("connecting.redeeming")}</li>
          <li class="done">${t("connecting.saving")}</li>
          <li class="active">
            <ha-spinner size="small"></ha-spinner> ${t("connecting.hello")}
          </li>
        </ol>
        ${this._error ? html`<ha-alert alert-type="error">${t(`error.${this._error}`) || this._error}</ha-alert>` : nothing}
      `;
    }
    // An enrolled controller shows the status page; a reauth shows it with a Reconnect button that
    // opens the link form again (the entry is updated in place, doc 19 §2.2).
    if (
      enrolled &&
      this._phase !== "previewing" &&
      !(snapshot.state === "reauth_required" && this._reconnecting)
    ) {
      return html`<emad-connect-status
        .hass=${this.hass}
        .localize=${this._localize}
        .snapshot=${snapshot}
        .busy=${this._busy}
        .error=${this._error}
        @emad-reconnect=${this._startReconnect}
        @emad-disconnect=${this._disconnect}
      ></emad-connect-status>`;
    }
    if (this._phase === "previewing" && this._preview) {
      return html`<emad-connect-preview-card
        .hass=${this.hass}
        .localize=${this._localize}
        .preview=${this._preview}
        .busy=${this._busy}
        .error=${this._error}
        @emad-connect=${this._connect}
        @emad-cancel=${this._cancel}
      ></emad-connect-preview-card>`;
    }
    return html`<emad-connect-link-form
      .localize=${this._localize}
      .busy=${this._busy}
      .error=${this._error}
      .value=${this._input}
      @emad-preview=${this._previewLink}
    ></emad-connect-link-form>`;
  }

  @state() private _reconnecting = false;

  private _startReconnect(): void {
    this._reconnecting = true;
    this._error = undefined;
    this._phase = "idle";
  }

  private async _previewLink(
    ev: CustomEvent<{ input: string; acceptHost: boolean }>
  ): Promise<void> {
    this._input = ev.detail.input;
    this._error = undefined;
    this._busy = true;
    try {
      let result = await this.hass.callWS<EmadPreviewResult>({
        type: WS_PREVIEW,
        input: this._input,
      });
      let previewError: string | undefined;
      if (
        !result.ok &&
        result.error === "host_not_allowed" &&
        this.hass.user?.is_owner
      ) {
        // Show the card with the override checkbox: preview again with the owner's acceptance.
        // The card stays even when that foreign cloud cannot be previewed (T-LK3): the owner must
        // see the host they are about to accept; the preview failure shows inside the card.
        const untrusted = await this.hass.callWS<EmadPreviewResult>({
          type: WS_PREVIEW,
          input: this._input,
          acceptHost: true,
        });
        if (untrusted.ok) {
          result = { ...untrusted, hostTrusted: false };
        } else {
          result = { ...result, hostTrusted: false };
          previewError = untrusted.error || "cannot_connect";
        }
      }
      if (
        result.ok ||
        (result.error === "host_not_allowed" && result.apiHost)
      ) {
        this._preview = result;
        this._phase = "previewing";
        this._error = previewError;
      } else {
        this._error = result.error || "unknown";
      }
    } catch (err: any) {
      this._error =
        err?.code === "unauthorized" ? "owner_required" : "cannot_connect";
    } finally {
      this._busy = false;
    }
  }

  private async _connect(
    ev: CustomEvent<{ acceptHost: boolean }>
  ): Promise<void> {
    this._error = undefined;
    this._busy = true;
    try {
      const result = await this.hass.callWS<EmadRedeemResult>({
        type: WS_REDEEM,
        input: this._input,
        acceptHost: ev.detail.acceptHost,
      });
      if (!result.ok) {
        this._error = result.error || "unknown";
        this._busy = false;
        return;
      }
      this._reconnecting = false;
      this._phase = "connecting";
      this._connectTimer = window.setTimeout(() => {
        if (this._phase === "connecting") {
          this._error = "cannot_connect";
        }
      }, CONNECT_TIMEOUT_MS);
      if (
        this._snapshot &&
        ["connected", "twin_syncing"].includes(this._snapshot.state)
      ) {
        this._finishConnecting();
      }
    } catch (err: any) {
      this._error =
        err?.code === "unauthorized" ? "owner_required" : "cannot_connect";
      this._busy = false;
    }
  }

  private _cancel(): void {
    this._phase = "idle";
    this._preview = undefined;
    this._error = undefined;
  }

  private async _disconnect(): Promise<void> {
    this._error = undefined;
    this._busy = true;
    try {
      const result = await this.hass.callWS<{ ok: boolean; error?: string }>({
        type: WS_DISCONNECT,
        reason: "disconnected_on_site",
      });
      if (!result.ok) {
        this._error = result.error || "unknown";
      } else {
        this._reconnecting = false;
        this._phase = "idle";
        this._input = "";
      }
    } catch (err: any) {
      this._error =
        err?.code === "unauthorized" ? "owner_required" : "cannot_connect";
    } finally {
      this._busy = false;
    }
  }

  static styles = emadControllerStyles;
}

declare global {
  interface HTMLElementTagNameMap {
    "ha-panel-emad-connect": HaPanelEmadConnect;
  }
}
