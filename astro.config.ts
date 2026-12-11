import { defineConfig } from "astro/config"
import sitemap from "@astrojs/sitemap"
import { satteri } from "@astrojs/markdown-satteri"
import {
  blockExpressiveCode,
  inlineExpressiveCode,
} from "./src/lib/expressive-code"
import { temmlMath } from "./src/lib/math"
import { mermaidDiagrams } from "./src/lib/mermaid"
import { calloutDirective } from "./src/lib/callout"
import { externalLinks } from "./src/lib/external-links"
import { headingAnchors } from "./src/lib/heading-anchors"

export default defineConfig({
  site: "https://misd1rected.github.io",
  output: "static",
  devToolbar: { enabled: false },
  compressHTML: true,
  integrations: [sitemap()],
  markdown: {
    syntaxHighlight: false,
    processor: satteri({
      features: { directive: true, math: true },
      mdastPlugins: [calloutDirective, inlineExpressiveCode, mermaidDiagrams, temmlMath],
      hastPlugins: [
        externalLinks,
        blockExpressiveCode,
        headingAnchors,
      ],
    }),
  },
})
