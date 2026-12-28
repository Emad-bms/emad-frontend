// Emad placeholder panel (additive, doc 13 §4.2): the twin/parking/units/alarms panels resolve
// from the sidebar today and show "Available after the twin sync" until P5/P15 ship the real shells.
import type { TemplateResult } from "lit";
import { css, html, LitElement } from "lit";
import { property } from "lit/decorators";
import type { LocalizeFunc } from "../../common/translations/localize";
import { computeRTLDirection } from "../../common/util/compute_rtl";
import "../../components/ha-card";
import "../../components/ha-svg-icon";
import "../../layouts/hass-subpage";
import type { HomeAssistant, PanelInfo, Route } from "../../types";

export class EmadPlaceholderPanel extends LitElement {
  @property({ attribute: false }) public hass!: HomeAssistant;

  @property({ type: Boolean, reflect: true }) public narrow = false;

  @property({ attribute: false }) public route!: Route;

  @property({ attribute: false }) public panel!: PanelInfo;

  protected fragment = "emad-twin";

  protected icon = "";

  public async connectedCallback(): Promise<void> {
    super.connectedCallback();
    await this.hass?.loadFragmentTranslation(this.fragment);
  }

  protected render(): TemplateResult {
    const localize = this.hass.localize as unknown as LocalizeFunc<string>;
    const title =
      localize(`ui.panel.${this.fragment}.title`) ||
      this.panel?.title ||
      this.fragment;
    return html`
      <hass-subpage
        .hass=${this.hass}
        .narrow=${this.narrow}
        main-page
        .header=${title}
        dir=${computeRTLDirection(this.hass)}
      >
        <div class="content">
          <ha-card outlined>
            <div class="card-content">
              ${
                this.icon
                  ? html`<ha-svg-icon .path=${this.icon}></ha-svg-icon>`
                  : ""
              }
              <p>${localize(`ui.panel.${this.fragment}.placeholder`)}</p>
            </div>
          </ha-card>
        </div>
      </hass-subpage>
    `;
  }

  static styles = css`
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
    ha-svg-icon {
      --mdc-icon-size: 40px;
      color: var(--primary-color);
    }
  `;
}
