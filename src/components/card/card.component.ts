import { Component, attachShadow, html, css } from "../../lib/easy-wc";

const cardTemplate = html`
  <div class="card">
    <slot></slot>
  </div>
`;

const cardStyles = css`
  :host {
    display: block;
  }

  .card {
    padding: 12px;
    border-radius: 8px;
    border: 1px solid #ccc;
    background: #ffffff;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  }
`;

@Component({
  selector: "in-card",
  template: cardTemplate,
  style: cardStyles,
})
export class CardComponent extends HTMLElement {
  constructor() {
    super();
    attachShadow(this);
  }
}
