import { Component, attachStyle, css } from "../../lib/easy-wc";

const buttonStyles = css`
  :host {
    display: inline-block;
  }

  :host([hidden]) {
    display: none;
  }

  button,
  :host {
    font-family: inherit;
    font-size: 14px;
  }

  :host {
    border: none;
    padding: 0;
  }

  :host([variant="primary"]) {
    --btn-bg: #4a67ff;
    --btn-color: #ffffff;
  }

  :host([variant="outline"]) {
    --btn-bg: #ffffff;
    --btn-color: #4a67ff;
    --btn-border: #4a67ff;
  }

  :host(:not([variant])) {
    --btn-bg: #4a67ff;
    --btn-color: #ffffff;
  }

  button {
    padding: 8px 14px;
    border-radius: 6px;
    border: 1px solid var(--btn-border, transparent);
    background: var(--btn-bg);
    color: var(--btn-color);
    cursor: pointer;
    transition: background 0.15s ease, transform 0.1s ease;
  }

  button:disabled {
    opacity: 0.6;
    cursor: default;
  }

  button:not(:disabled):hover {
    transform: translateY(-1px);
  }

  button:not(:disabled):active {
    transform: translateY(0);
  }
`;

@Component({
  selector: "in-button",
  custom: { extends: "button" },
  style: buttonStyles,
})
export class ButtonComponent extends HTMLButtonElement {
  constructor() {
    super();
    attachStyle(this);
  }
}
