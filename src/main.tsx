import { mount } from "@zaakiyjs/dom";
import "virtual:zaakiy-styles.css";
import "./styles/theme.css";
import { App } from "./App";

const target = document.getElementById("app");
if (!target) {
  throw new Error("Missing #app mount container");
}

const hash = window.location.hash;
if (hash === "#docs" || hash.startsWith("#doc-")) {
  window.location.replace("/docs/" + (hash === "#docs" ? "" : hash));
} else {
  target.replaceChildren();
  mount(() => <App />, target);
  if (hash.length > 1) {
    requestAnimationFrame(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    });
  }
}
