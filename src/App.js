import Navigation from "./Navigation";
import Loading from "./Loading";
import CalendarGrid from "./CalendarGrid";
import { useState, useEffect } from "react";
import { fetchEventsJSON } from "./utils/api";
import Filters from "./Filters";
import "./calendar.css";

function App({ url, defaultView }) {
  const [data, setData] = useState([]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState(defaultView || "week");
  const [filteredData, setFilteredData] = useState([]);
  const toggleFilters = () => {
    const element = document.getElementById("filterRow");
    element.classList.toggle('visible');
  };
  useEffect(() => {
    fetchEventsJSON(url)
      .then((response) => response.json())
      .then((res) => {
        const eventMod = res.map((event, i) => {
          const date = new Date(event.start_time);
          return {
            id: i,
            eventDetails: event.event_description_details,
            event: event.event_name,
            link: event.url,
            date: `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`,
          };
        });
        setData(eventMod);
        setFilteredData(eventMod); // initialize filteredData
      });
  }, []);

  // const fetchEventsJSON = (api_url) => {
  //   // Get events from Today - 7 days
  //   // const d = new Date();
  //   // const dateMinus7 = new Date(d.setDate(d.getDate() - 7));
  //   // let api_url = `${url}?$where=start_time > '${
  //   //   dateMinus7.toISOString().split("T")[0]
  //   // }'`;
  //   // $where=start_time%20%3E%20%272023-01-01%27
  //   return fetch(api_url);
  // };
  return (
    <>
      <div className="calendar version-update">
        <Navigation
          setView={setView}
          view={view}
          setCurrentDate={setCurrentDate}
          currentDate={currentDate}
          toggleFilters={toggleFilters}
        />
        <div className={`row filter-row smooth-transition`} id="filterRow">
          <Filters data={data} setFilteredData={setFilteredData} />
        </div>
        <div className="row">
          <div className="container" id="cal-container">
            {data.length <= 0 ? (
              <Loading />
            ) : (
              <>
                <CalendarGrid
                  data={filteredData}
                  view={view}
                  currentDate={currentDate}
                />
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
export default App;
