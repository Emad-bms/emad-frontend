// Emad emad-parking panel shell (additive, doc 13 §4.2) - placeholder until the twin embed lands (P5-08 / P15).
import { mdiParking } from "@mdi/js";
import { customElement } from "lit/decorators";
import { EmadPlaceholderPanel } from "../../emad/panels/emad-placeholder-panel";

@customElement("ha-panel-emad-parking")
export class HaPanelUemadUparking extends EmadPlaceholderPanel {
  protected fragment = "emad-parking";

  protected icon = mdiParking;
}

declare global {
  interface HTMLElementTagNameMap {
    "ha-panel-emad-parking": HaPanelUemadUparking;
  }
}
