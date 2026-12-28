// Emad emad-alarms panel shell (additive, doc 13 §4.2) - placeholder until the twin embed lands (P5-08 / P15).
import { mdiBellAlertOutline } from "@mdi/js";
import { customElement } from "lit/decorators";
import { EmadPlaceholderPanel } from "../../emad/panels/emad-placeholder-panel";

@customElement("ha-panel-emad-alarms")
export class HaPanelUemadUalarms extends EmadPlaceholderPanel {
  protected fragment = "emad-alarms";

  protected icon = mdiBellAlertOutline;
}

declare global {
  interface HTMLElementTagNameMap {
    "ha-panel-emad-alarms": HaPanelUemadUalarms;
  }
}
