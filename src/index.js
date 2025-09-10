import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
//const SOCRATA_API = "https://data.kingcounty.gov/resource/grxi-zqg2.json?$query=SELECT * WHERE start_time > '2023-01-01' AND display_on_kc_home_page = true";
const SOCRATA_API = window.SOCRATA_API;
const rootDiv = document.getElementById("cal-root");
const defaultView = rootDiv.dataset.defaultView;
const root = ReactDOM.createRoot(rootDiv);
root.render(
  <React.StrictMode>
    <App url={SOCRATA_API} defaultView={defaultView} />
  </React.StrictMode>
);
export { SOCRATA_API };

