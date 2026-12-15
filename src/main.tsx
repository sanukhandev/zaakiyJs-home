import { mount } from "@zaakiyjs/dom";
import "virtual:zaakiy-styles.css";
import "./styles/theme.css";
import { App } from "./App";

const target = document.getElementById("app");
if (!target) {
  throw new Error("Missing #app mount container");
}

mount(() => <App />, target);
