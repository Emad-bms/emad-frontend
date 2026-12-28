# src/emad/embed — the vendored `<emad-twin-viewer>` bundle

Built in the `Emad-bms` monorepo by `emad-web`'s twin-embed target (doc 14 §4, PLAN.md P5-04) and
copied here (doc 13 §4.1 F3 — `build-scripts/gulp/gather-static.js` ships this directory in the wheel
at `/static/emad/`):

```
cd Emad-bms/emad-web && npm run build:twin-embed -- --out ../../emad-frontend/src/emad/embed
```

`manifest.json` names the content-hashed files (`emad-twin-viewer.<hash>.js`, `.<hash>.css`,
`.portal.<hash>.css`) and records the emad-web commit they were built from; the panel
(`src/panels/emad-twin/ha-panel-emad-twin.ts`) imports the manifest at build time, so a new bundle is
always a new file name for the Home Assistant static cache. Never edit these files by hand.
