function closestRoot(baseElement: Element): HTMLElement | ShadowRoot {
  const root = baseElement.getRootNode();

  if (root !== document) {
    return root as ShadowRoot;
  }

  return document.head;
}


export function attachStyle(context: any): void {
  const closest = closestRoot(context);
  const meta = context.elementMeta as
    | { selector?: string; style?: string }
    | undefined;

  if (!meta || !meta.selector || !meta.style) {
    return;
  }

  const styleId = `${meta.selector}-component-style`;

  if (
    (closest as HTMLElement).tagName === "HEAD" &&
    document.getElementById(styleId)
  ) {
    return;
  }

  if ("querySelector" in closest && closest.querySelector(`#${styleId}`)) {
    return;
  }

  const styleElement = document.createElement("style");
  styleElement.setAttribute("id", styleId);
  styleElement.innerText = meta.style;

  closest.appendChild(styleElement);
}
