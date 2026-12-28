// Modified by Emad — additive rspack plugin (doc 06 B7, doc 12 §12.3 "prefer transforms over patches").
// Rewrites the upstream product name in every emitted JS chunk so hard-coded UI strings
// (document title, connection toasts, dialog titles) read "Emad Site Controller" without
// editing the dozens of upstream source files that carry them. Installation types, API
// values and the licence attribution are protected (see emad-rebrand.cjs).
"use strict";

const { rebrandBundleSource } = require("./emad-rebrand.cjs");

class EmadRebrandPlugin {
  apply(compiler) {
    const { sources } = compiler.webpack;
    const stage =
      compiler.webpack.Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_INLINE;
    compiler.hooks.thisCompilation.tap("EmadRebrandPlugin", (compilation) => {
      compilation.hooks.processAssets.tap(
        {
          name: "EmadRebrandPlugin",
          stage,
        },
        (assets) => {
          for (const [name, asset] of Object.entries(assets)) {
            if (!name.endsWith(".js")) {
              continue;
            }
            const source = asset.source().toString();
            const rebranded = rebrandBundleSource(source);
            if (rebranded !== source) {
              compilation.updateAsset(name, new sources.RawSource(rebranded));
            }
          }
        }
      );
    });
  }
}

module.exports = { EmadRebrandPlugin };
