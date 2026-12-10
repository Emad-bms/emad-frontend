import { css } from "lit";

export const emadControllerStyles = css`
  :host {
    display: block;
  }
  .content {
    --emad-mint: #69e1b7;
    --emad-ink: #181715;
    --emad-text: var(--primary-text-color, #181715);
    --emad-muted: var(--secondary-text-color, #65756a);
    --emad-surface: var(--card-background-color, #ffffff);
    --emad-line: color-mix(in srgb, var(--emad-text) 14%, transparent);
    --emad-depth: color-mix(
      in srgb,
      var(--emad-mint) 12%,
      var(--primary-background-color)
    );
    --emad-cut: 16px;
    max-inline-size: 1240px;
    margin-inline: auto;
    padding: 28px 36px 48px;
    color: var(--emad-text);
  }
  .topbar,
  .identity,
  .top-actions,
  .status-chip,
  .section-heading,
  .metric-heading,
  .tool-content,
  .footer,
  .footer-brand {
    display: flex;
    align-items: center;
  }
  .topbar {
    justify-content: space-between;
    gap: 20px;
    margin-block-end: 26px;
  }
  .identity {
    gap: 14px;
    min-inline-size: 0;
  }
  .logo-frame {
    display: grid;
    place-items: center;
    inline-size: 48px;
    block-size: 48px;
    flex: 0 0 48px;
    background: #17271e;
    border: 1px solid #315b43;
    clip-path: polygon(
      0 0,
      calc(100% - 8px) 0,
      100% 8px,
      100% 100%,
      8px 100%,
      0 calc(100% - 8px)
    );
  }
  .logo-frame ha-logo-svg {
    inline-size: 40px;
    block-size: 40px;
  }
  .identity-title {
    font-size: 19px;
    font-weight: 650;
    letter-spacing: -0.035em;
  }
  .identity-subtitle {
    margin-block-start: 3px;
    font-size: 12px;
    color: var(--emad-muted);
  }
  .top-actions {
    gap: 10px;
  }
  .status-chip {
    gap: 8px;
    padding: 8px 12px;
    min-block-size: 20px;
    font-size: 12px;
    font-weight: 500;
    white-space: nowrap;
    background: color-mix(in srgb, var(--emad-mint) 8%, var(--emad-surface));
    border: 1px solid color-mix(in srgb, var(--emad-mint) 22%, var(--emad-line));
    border-radius: 6px;
  }
  .status-dot {
    inline-size: 6px;
    block-size: 6px;
    border-radius: 50%;
    background: var(--emad-mint);
    flex-shrink: 0;
  }
  .status-dot.offline {
    background: var(--warning-color, #e2a661);
  }
  .settings-link {
    display: grid;
    place-items: center;
    inline-size: 42px;
    block-size: 42px;
    border: 1px solid var(--emad-line);
    color: var(--emad-muted);
    border-radius: 6px;
    transition:
      color 160ms ease,
      background 160ms ease;
  }
  .settings-link:hover {
    color: var(--emad-text);
    background: var(--emad-line);
  }
  ha-svg-icon {
    --mdc-icon-size: 20px;
  }
  a {
    text-decoration: none;
  }
  a:focus-visible {
    outline: 2px solid var(--emad-mint);
    outline-offset: 4px;
  }
  .iso-panel {
    position: relative;
    isolation: isolate;
  }
  .iso-panel::before,
  .iso-panel::after {
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;
    clip-path: polygon(
      0 0,
      calc(100% - var(--emad-cut)) 0,
      100% var(--emad-cut),
      100% 100%,
      var(--emad-cut) 100%,
      0 calc(100% - var(--emad-cut))
    );
  }
  .iso-panel::before {
    background: var(--emad-depth);
    transform: translate(0, 5px);
    z-index: -2;
  }
  .iso-panel::after {
    background: var(--emad-line);
    z-index: -1;
  }
  .panel-face {
    margin: 1px;
    background: var(--emad-surface);
    min-inline-size: 0;
    clip-path: polygon(
      0 0,
      calc(100% - var(--emad-cut)) 0,
      100% var(--emad-cut),
      100% 100%,
      var(--emad-cut) 100%,
      0 calc(100% - var(--emad-cut))
    );
  }
  .hero {
    --emad-depth: #103d2c;
    --emad-line: #355442;
    margin-block-end: 26px;
  }
  .hero .panel-face {
    min-block-size: 242px;
    position: relative;
    overflow: hidden;
    background:
      radial-gradient(ellipse at 86% 85%, #254835 0%, transparent 58%), #15241b;
    color: #f2f5ee;
  }
  .hero-copy {
    position: relative;
    z-index: 1;
    padding: 30px 36px 32px;
    max-inline-size: 55%;
  }
  .eyebrow {
    display: flex;
    align-items: center;
    gap: 9px;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.055em;
    color: #a3b7a7;
    margin: 0 0 14px;
  }
  .eyebrow::before {
    content: "";
    inline-size: 18px;
    block-size: 1px;
    background: var(--emad-mint);
  }
  h1 {
    margin: 0;
    font-size: clamp(30px, 3.6vw, 48px);
    line-height: 1.08;
    font-weight: 500;
    letter-spacing: -0.055em;
    overflow-wrap: anywhere;
  }
  h1 span {
    display: block;
    color: var(--emad-mint);
  }
  .hero-description {
    max-inline-size: 380px;
    margin: 16px 0 0;
    color: #acbdb0;
    font-size: 13px;
    line-height: 1.65;
  }
  .hero-link {
    display: inline-flex;
    gap: 8px;
    align-items: center;
    color: #ddf7e9;
    font-size: 12px;
    font-weight: 500;
    margin-block-start: 18px;
    padding-block: 4px;
    min-block-size: 24px;
  }
  .hero-link:hover {
    color: var(--emad-mint);
  }
  .hero-link ha-svg-icon {
    --mdc-icon-size: 16px;
  }
  emad-isometric-scene {
    position: absolute;
    inset-inline-end: 1%;
    inset-block-start: 0;
    inline-size: 46%;
    block-size: 290px;
  }
  .hero-note {
    position: absolute;
    inset-inline-end: 28px;
    inset-block-end: 20px;
    display: flex;
    align-items: center;
    gap: 6px;
    color: #9dbcaa;
    font-size: 10px;
    letter-spacing: 0.02em;
  }
  .hero-note ha-svg-icon {
    --mdc-icon-size: 14px;
  }
  .metrics {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 16px;
    margin-block-end: 32px;
  }
  .metric {
    --emad-cut: 11px;
    min-inline-size: 0;
  }
  .metric .panel-face {
    box-sizing: border-box;
    padding: 16px 18px 14px;
    block-size: calc(100% - 2px);
    min-block-size: 112px;
  }
  .metric-heading {
    gap: 8px;
    color: var(--emad-muted);
    font-size: 11px;
    font-weight: 500;
    margin-block-end: 10px;
  }
  .metric-heading ha-svg-icon {
    --mdc-icon-size: 15px;
  }
  .metric-value {
    font-size: 25px;
    font-weight: 550;
    letter-spacing: -0.04em;
    line-height: 1.15;
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }
  .metric-detail {
    color: var(--emad-muted);
    font-size: 10px;
    margin-block-start: 6px;
    line-height: 1.5;
  }
  .metric.featured {
    --emad-line: #8ce8c4;
    --emad-depth: #246b4c;
  }
  .metric.featured .panel-face {
    color: var(--emad-ink);
    background: var(--emad-mint);
  }
  .metric.featured .metric-heading,
  .metric.featured .metric-detail {
    color: #234b36;
  }
  .workspace {
    display: grid;
    grid-template-columns: minmax(0, 1.2fr) minmax(260px, 1fr);
    gap: 28px;
    align-items: start;
  }
  .section-heading {
    justify-content: space-between;
    gap: 12px;
    margin-block-end: 14px;
  }
  .section-heading h2 {
    margin: 0;
    font-size: 15px;
    font-weight: 550;
    letter-spacing: -0.025em;
  }
  .section-index {
    color: var(--emad-muted);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
    letter-spacing: 0.04em;
    opacity: 0.7;
  }
  .connection-card .panel-face {
    padding: 26px;
    min-block-size: 288px;
  }
  .connection-card {
    --emad-line: color-mix(
      in srgb,
      var(--emad-mint) 35%,
      var(--divider-color, #d6d0cb)
    );
  }
  .tools {
    display: grid;
    gap: 10px;
  }
  .tool {
    --emad-cut: 10px;
    color: var(--emad-text);
    display: block;
  }
  .tool::before {
    transform: translate(0, 3px);
  }
  .tool .panel-face {
    transition: background 170ms ease;
  }
  .tool-content {
    gap: 14px;
    padding: 15px 17px;
    min-block-size: 44px;
  }
  .tool:hover .panel-face {
    background: color-mix(in srgb, var(--emad-mint) 7%, var(--emad-surface));
  }
  .tool-icon {
    display: grid;
    place-items: center;
    inline-size: 38px;
    block-size: 38px;
    flex: 0 0 38px;
    color: var(--emad-mint);
    background: color-mix(in srgb, var(--emad-mint) 10%, var(--emad-surface));
    clip-path: polygon(
      0 0,
      calc(100% - 7px) 0,
      100% 7px,
      100% 100%,
      7px 100%,
      0 calc(100% - 7px)
    );
  }
  .tool-text {
    flex: 1;
    min-inline-size: 0;
  }
  .tool-title {
    display: block;
    font-size: 13px;
    font-weight: 550;
    letter-spacing: -0.015em;
  }
  .tool-description {
    display: block;
    margin-block-start: 4px;
    color: var(--emad-muted);
    font-size: 11px;
    line-height: 1.45;
  }
  .tool-arrow {
    color: var(--emad-muted);
    --mdc-icon-size: 17px;
  }
  .footer {
    justify-content: space-between;
    gap: 16px;
    border-block-start: 1px solid var(--emad-line);
    padding-block-start: 20px;
    margin-block-start: 34px;
    color: var(--emad-muted);
    font-size: 10px;
  }
  .footer-brand {
    gap: 7px;
  }
  .footer ha-logo-svg {
    inline-size: 23px;
    block-size: 23px;
  }
  .center {
    display: flex;
    justify-content: center;
    padding: 32px;
  }
  .steps {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 12px;
  }
  .steps li {
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--emad-muted);
  }
  .steps li.active {
    color: var(--emad-text);
  }
  .steps li.done::before {
    content: "✓";
    color: var(--success-color, var(--emad-mint));
  }
  ha-alert {
    display: block;
    margin-block-start: 12px;
  }
  .content[dir="rtl"] .tool-arrow {
    transform: scaleX(-1);
  }
  @media (max-width: 1050px) {
    .content {
      padding: 24px 24px 40px;
    }
    .hero-copy {
      padding: 28px;
    }
    .workspace {
      gap: 20px;
      grid-template-columns: minmax(0, 1.1fr) minmax(235px, 1fr);
    }
    .connection-card .panel-face {
      padding: 22px;
    }
  }
  @media (max-width: 760px) {
    .content {
      padding: 20px 18px 32px;
    }
    .topbar {
      margin-block-end: 20px;
      gap: 12px;
    }
    .identity-title {
      font-size: 17px;
    }
    .identity-subtitle {
      font-size: 10px;
    }
    .top-actions .settings-link {
      display: none;
    }
    .status-chip {
      padding: 7px 9px;
      font-size: 10px;
    }
    .metrics {
      gap: 12px;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      margin-block-end: 26px;
    }
    .workspace {
      grid-template-columns: minmax(0, 1fr);
      gap: 28px;
    }
    .hero-copy {
      max-inline-size: 58%;
      padding: 24px;
    }
    h1 {
      font-size: 34px;
    }
    .hero-description {
      font-size: 12px;
    }
    emad-isometric-scene {
      inline-size: 50%;
      inset-inline-end: -3%;
      inset-block-start: 18px;
    }
    .hero-note {
      display: none;
    }
  }
  @media (max-width: 480px) {
    .hero .panel-face {
      min-block-size: 340px;
    }
    .hero-copy {
      max-inline-size: none;
      padding: 24px;
    }
    h1 {
      font-size: 34px;
      max-inline-size: 100%;
    }
    .hero-description {
      max-inline-size: 100%;
    }
    .hero-link {
      margin-block-start: 10px;
    }
    emad-isometric-scene {
      inline-size: 250px;
      block-size: 175px;
      inset-inline-end: -12px;
      inset-block-start: auto;
      inset-block-end: -24px;
      opacity: 0.75;
    }
    .hero-copy {
      padding-block-end: 130px;
    }
    .top-actions {
      flex-shrink: 0;
    }
    .identity {
      gap: 10px;
    }
    .logo-frame {
      inline-size: 40px;
      block-size: 40px;
      flex-basis: 40px;
    }
    .logo-frame ha-logo-svg {
      inline-size: 34px;
      block-size: 34px;
    }
    .identity-title {
      font-size: 15px;
    }
    .metric .panel-face {
      padding: 15px;
    }
    .metric-value {
      font-size: 24px;
    }
    .connection-card .panel-face {
      padding: 22px 20px;
    }
    .footer {
      flex-wrap: wrap;
      font-size: 10px;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      transition: none !important;
      scroll-behavior: auto !important;
    }
  }
`;
