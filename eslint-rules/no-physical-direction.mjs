// Blocks physical left/right styling so RTL (ckb, ar) works. Use logical CSS instead:
// ms-/me-/ps-/pe-/start-/end-/text-start/text-end, margin-inline-*, inset-inline-*.

const TW_PHYSICAL =
  /(?:^|[\s:"'`!])-?(?:m[lr]|p[lr]|scroll-m[lr]|scroll-p[lr]|left|right|border-[lr]|rounded-(?:[lr]|tl|tr|bl|br)|text-(?:left|right)|float-(?:left|right)|clear-(?:left|right)|space-x-reverse|origin-(?:top-|bottom-)?(?:left|right))(?:-|(?=[\s"'`]|$))/;

const STYLE_PHYSICAL = new Set([
  "left",
  "right",
  "marginLeft",
  "marginRight",
  "paddingLeft",
  "paddingRight",
  "borderLeft",
  "borderRight",
  "borderLeftWidth",
  "borderRightWidth",
  "borderLeftColor",
  "borderRightColor",
  "borderTopLeftRadius",
  "borderTopRightRadius",
  "borderBottomLeftRadius",
  "borderBottomRightRadius",
]);

const STYLE_VALUE = /^(?:left|right)$/;

/** @type {import("eslint").Rule.RuleModule} */
const rule = {
  meta: {
    type: "problem",
    docs: { description: "Disallow physical left/right styles; use logical (start/end) ones" },
    schema: [],
    messages: {
      tw: 'Physical class "{{cls}}". Use logical classes (ms-/me-/ps-/pe-/start-/end-/text-start/text-end).',
      style: 'Physical style "{{prop}}". Use a logical property (marginInlineStart, insetInlineEnd, …).',
    },
  },
  create(context) {
    const checkText = (node, text) => {
      for (const token of text.split(/\s+/)) {
        const m = ` ${token}`.match(TW_PHYSICAL);
        if (m) context.report({ node, messageId: "tw", data: { cls: token } });
      }
    };
    const inClassContext = (node) => {
      for (let p = node.parent; p; p = p.parent) {
        if (p.type === "JSXAttribute") return /^(className|class)$/.test(p.name.name);
        if (p.type === "CallExpression") {
          const callee = p.callee.name ?? p.callee.property?.name;
          if (/^(cn|clsx|cva|tw|classNames)$/.test(callee ?? "")) return true;
        }
        if (p.type === "VariableDeclarator" && /class/i.test(p.id?.name ?? "")) return true;
        if (p.type === "Property" && /class/i.test(p.key?.name ?? "")) return true;
      }
      return false;
    };
    return {
      Literal(node) {
        if (typeof node.value === "string" && inClassContext(node)) checkText(node, node.value);
      },
      TemplateElement(node) {
        if (inClassContext(node)) checkText(node, node.value.raw);
      },
      JSXAttribute(node) {
        if (node.name.name !== "style" || node.value?.expression?.type !== "ObjectExpression") return;
        for (const prop of node.value.expression.properties) {
          const key = prop.key?.name ?? prop.key?.value;
          if (STYLE_PHYSICAL.has(key))
            context.report({ node: prop, messageId: "style", data: { prop: key } });
          else if (/^(textAlign|float|clear)$/.test(key) && STYLE_VALUE.test(prop.value?.value ?? ""))
            context.report({ node: prop, messageId: "style", data: { prop: `${key}: ${prop.value.value}` } });
        }
      },
    };
  },
};

export default rule;
