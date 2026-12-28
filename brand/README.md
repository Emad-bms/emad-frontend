# Emad brand assets for the frontend fork

- `emad-mark.svg` — the Emad mark (from `emad-web/public/logo.svg` in the monorepo, black square dropped, square view box). Source of the icon set, the launch screen and `<ha-logo-svg>`.
- `emad-mark-mono.svg` — monochrome silhouette for `public/static/icons/mask-icon.svg`.
- Colours: mark fill `#60C093` (the asset), product accent / theme colour `#69E1B7`, ink `#181715` (doc 06 §2, doc 13 P1).

Regenerate the icon set (doc 06 B2; needs `sharp`, which is not a dependency of the fork — install it in a scratch directory and point `NODE_PATH` at it, or run from a folder that has it):

    node script/emad-rebrand.mjs --icons

Everything else the script does (string transform, modification list) needs no extra package and runs at build time.
