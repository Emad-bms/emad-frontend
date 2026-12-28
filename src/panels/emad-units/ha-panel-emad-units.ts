// Emad emad-units panel shell (additive, doc 13 §4.2) - placeholder until the twin embed lands (P5-08 / P15).
import { mdiHomeGroup } from "@mdi/js";
import { customElement } from "lit/decorators";
import { EmadPlaceholderPanel } from "../../emad/panels/emad-placeholder-panel";

@customElement("ha-panel-emad-units")
export class HaPanelUemadUunits extends EmadPlaceholderPanel {
  protected fragment = "emad-units";

  protected icon = mdiHomeGroup;
}

declare global {
  interface HTMLElementTagNameMap {
    "ha-panel-emad-units": HaPanelUemadUunits;
  }
}
