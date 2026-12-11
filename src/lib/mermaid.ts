import { toHtml } from "hast-util-to-html"
import { h } from "hastscript"
import { defineMdastPlugin } from "satteri"

export const mermaidDiagrams = defineMdastPlugin({
  name: "mermaid-diagrams",
  code(node) {
    if (node.lang !== "mermaid") return

    return {
      type: "html",
      value: toHtml(h("pre", { class: "mermaid-diagram", tabIndex: 0 }, node.value)),
    }
  },
})
