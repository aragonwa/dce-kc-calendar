import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
// const SOCRATA_API = 'https://data.kingcounty.gov/resource/grxi-zqg2.json?$where=start_time%20%3E%20%272023-01-01%27';
// const SOCRATA_API = 'https://data.kingcounty.gov/resource/grxi-zqg2.json';
const root = ReactDOM.createRoot(document.getElementById("cal-root"));
root.render(
  <React.StrictMode>
    <App url={window.SOCRATA_API} />
  </React.StrictMode>
);
