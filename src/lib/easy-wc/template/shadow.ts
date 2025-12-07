import type { ElementMeta } from "../decorator";

type DecoratedElement = HTMLElement & {
  elementMeta?: ElementMeta;
};


export function attachShadow(
  context: DecoratedElement,
  options?: ShadowRootInit
): ShadowRoot {
  const shadowRoot = context.attachShadow(options || { mode: "open" });

  const meta = context.elementMeta || {};
  const styles = meta.style || "";
  const markup = meta.template || "";

  const template = document.createElement("template");
  template.innerHTML = `<style>${styles}</style>${markup}`;

  shadowRoot.appendChild(template.content.cloneNode(true));

  return shadowRoot;
}
