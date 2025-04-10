import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
// const SOCRATA_API = 'https://data.kingcounty.gov/resource/grxi-zqg2.json?$where=start_time%20%3E%20%272023-01-01%27';
// const SOCRATA_API = 'https://data.kingcounty.gov/resource/grxi-zqg2.json';
const rootDiv = document.getElementById("cal-root");
const defaultView = rootDiv.dataset.defaultView;
const root = ReactDOM.createRoot(rootDiv);
root.render(
  <React.StrictMode>
    <App url={window.SOCRATA_API} defaultView={defaultView} />
  </React.StrictMode>
);
