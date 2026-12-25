# Self-hosted fonts

Two open-source variable fonts are self-hosted for the 101 Social Phase 2 style frame. No remote font requests are made at runtime.

| Role | File | Family / axis | Bytes | SHA-256 | Source |
|---|---|---|---|---|---|
| Headings | `manrope.woff2` | Manrope, variable weight 200–800, Latin subset | 24,532 | `8c2def024c1bf31aacf3624ae3c4d701269b4ec3dc765c04830839f0d36b2d9e` | `@fontsource-variable/manrope@5.3.2`, file `manrope-latin-wght-normal.woff2` |
| Body | `inter.woff2` | Inter, variable weight 100–900, Latin subset | 48,368 | `7607354f1c7c3affaa83d5efbc70b35528d5f4a9d2976f5537c21a5ffc9caa90` | `@fontsource-variable/inter@5.3.2`, file `inter-latin-wght-normal.woff2` |

## License

Both families are licensed under the **SIL Open Font License, Version 1.1**. Full license texts are stored beside the fonts as `OFL-Manrope.txt` and `OFL-Inter.txt`.

- Manrope: Copyright 2019 The Manrope Project Authors (https://github.com/googlefonts/manrope)
- Inter: Copyright 2016 The Inter Project Authors (https://github.com/rsms/inter)

## Source and retrieval (25 December 2026)

- Manrope tarball: `https://registry.npmjs.org/@fontsource-variable/manrope/-/manrope-5.3.2.tgz` (HTTP 200, 81,868 bytes)
- Inter tarball: `https://registry.npmjs.org/@fontsource-variable/inter/-/inter-5.3.2.tgz` (HTTP 200, 1,885,828 bytes)

Both files begin with the `wOF2` signature and are loaded at build time through `next/font/local` (see `src/app/layout.tsx`). Only the Latin-weight normal subsets are shipped. Italic faces and extended subsets are not included.

The font choice remains a working Phase 2 default pending owner sign-off; see `change.md` at the project root.
