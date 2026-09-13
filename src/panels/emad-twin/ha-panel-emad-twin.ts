// Emad emad-twin panel shell (additive, doc 13 §4.2) - placeholder until the twin embed lands (P5-08 / P15).
import { mdiCubeOutline } from "@mdi/js";
import { customElement } from "lit/decorators";
import { EmadPlaceholderPanel } from "../../emad/panels/emad-placeholder-panel";

@customElement("ha-panel-emad-twin")
export class HaPanelUemadUtwin extends EmadPlaceholderPanel {
  protected fragment = "emad-twin";

  protected icon = mdiCubeOutline;
}

declare global {
  interface HTMLElementTagNameMap {
    "ha-panel-emad-twin": HaPanelUemadUtwin;
  }
}
