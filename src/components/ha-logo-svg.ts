// Modified by Emad — B4: renders the Emad mark; the element name is kept so call sites are untouched (doc 06 §4).
import type { TemplateResult } from "lit";
import { css, LitElement, html } from "lit";
import { customElement } from "lit/decorators";

const EMAD_MARK =
  "M797.53 502.13 538.66 547.78V484.13L797.53 438.48ZM764.64 417.85l-151.72 26.75v-36.95c9.93-11.83 16.37-19.51 26.3-31.34l125.42-22.12ZM417.16 569.38 203.45 607.06V543.41L417.16 505.73ZM417.16 479.17l-151.52 26.72v-63.65l114.17-20.13c15.16 12.72 22.19 18.62 37.35 31.34ZM655.62 618.73l-159.08 28.05c-20.21-16.96-29.59-24.83-49.81-41.79V410.25l63.65-11.22v181.66l145.23-25.61Z";

@customElement("ha-logo-svg")
export class HaLogoSvg extends LitElement {
  protected render(): TemplateResult {
    return html`<svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="153 153 694 694"
    >
      <path fill="#60C093" d=${EMAD_MARK} />
    </svg>`;
  }

  static styles = css`
    :host {
      display: var(--ha-icon-display, inline-flex);
      align-items: center;
      justify-content: center;
      position: relative;
      vertical-align: middle;
      fill: currentcolor;
      width: var(--mdc-icon-size, 24px);
      height: var(--mdc-icon-size, 24px);
    }
    svg {
      width: 100%;
      height: 100%;
      pointer-events: none;
      display: block;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "ha-logo-svg": HaLogoSvg;
  }
}
