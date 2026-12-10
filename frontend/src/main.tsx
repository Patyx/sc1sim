import { createRoot } from "react-dom/client";
import App from "./App";
import { connect, loadServerSettings } from "./lib/store";
import "./styles.css";

loadServerSettings().finally(() => {
  connect();
  createRoot(document.getElementById("root")!).render(<App />);
});
