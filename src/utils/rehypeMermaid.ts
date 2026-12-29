import { visit } from "unist-util-visit";

interface HastNode {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
}

function extractText(node: HastNode): string {
  if (node.type === "text" && typeof node.value === "string") {
    return node.value;
  }
  if (!Array.isArray(node.children)) return "";
  return node.children.map(extractText).join("");
}

export function rehypeMermaidClient() {
  return (tree: HastNode) => {
    visit(tree, "element", (node: HastNode, index?: number, parent?: HastNode) => {
      if (!parent?.children || typeof index !== "number" || node.tagName !== "pre") return;

      const dataLang = node.properties?.dataLanguage ?? node.properties?.["data-language"];
      const codeChild = node.children?.find(c => c.type === "element" && c.tagName === "code");
      const codeClass = codeChild?.properties?.className;
      const isMermaidClass = Array.isArray(codeClass) && codeClass.some(c => String(c) === "language-mermaid");

      if (dataLang !== "mermaid" && !isMermaidClass) return;

      const source = extractText(codeChild ?? node).trim();
      const encoded = Buffer.from(source, "utf8").toString("base64");

      parent.children[index] = {
        type: "element",
        tagName: "div",
        properties: {
          className: [
            "mermaid-diagram",
            "not-prose",
            "my-8",
            "flex",
            "justify-center",
            "overflow-x-auto",
            "rounded-xl",
            "border",
            "border-zinc-200",
            "bg-zinc-50",
            "p-5",
            "dark:border-zinc-800",
            "dark:bg-zinc-900/60",
          ],
          "data-mermaid": encoded,
        },
        children: [
          {
            type: "element",
            tagName: "pre",
            properties: {
              className: ["m-0", "text-xs", "leading-relaxed", "text-zinc-500", "dark:text-zinc-400"],
            },
            children: [{ type: "text", value: source }],
          },
        ],
      };
    });
  };
}
