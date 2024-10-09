import WeekEventView from "./WeekEventView";
import { Modal } from './Modal';
import { useState } from 'react';

function WeekView({ currentDate, events }) {
  const [modalData, setModalData] = useState({});

  const launchModal = (e, key) => {
    e.preventDefault();
    setModalData(events.filter(item => { return item.id === key; })[0]);
    window.$('#exampleModal').modal();
  };
  const filterByWeek = (events) => {
    const first = currentDate.getDate() - currentDate.getDay();
    const options = { month: "numeric", day: "numeric", year: "numeric" };
    let firstDate = new Date(
      new Date(currentDate).setDate(first)
    ).toLocaleString("en-US", options);
    let lastDate = new Date(
      new Date(currentDate).setDate(first + 6)
    ).toLocaleString("en-US", options);
    return events.filter(function (event) {
      return (
        new Date(event.date) >= new Date(firstDate) &&
        new Date(event.date) <= new Date(lastDate)
      );
    });
  };
  const groupBy = (xs, key) => {
    return xs.reduce(function (rv, x) {
      let v = key instanceof Function ? key(x) : x[key];
      let el = rv.find((r) => r && r.key === v);
      if (el) {
        el.values.push(x);
      } else {
        rv.push({ key: v, values: [x] });
      }
      return rv;
    }, []);
  };
  const filteredEvents = filterByWeek(sortByDate(events));
  const groupedEvents = groupBy(filteredEvents, "date");

  const getDateRangeWeek = () => {
    const first = currentDate.getDate() - currentDate.getDay();

    const options = { month: "numeric", day: "numeric", year: "numeric" };
    let firstDate = new Date(
      new Date(currentDate).setDate(first)
    ).toLocaleString("en-US", options);

    let lastDate = new Date(
      new Date(currentDate).setDate(first + 6)
    ).toLocaleString("en-US", options);
    return `${firstDate} - ${lastDate}`;
  };
  return (
    <>
      {groupedEvents.length <= 0 ? (
        <>
          <div className="calendar-date-range">{getDateRangeWeek()}</div>
          <div className="calendar-event-details" style={{ alignSelf: "stretch" }}>
            <div className="calendar-event-title" style={{ paddingLeft: "12px" }}>Nothing scheduled this week</div>
          </div>
        </>
      ) : (
        <>
          <div className="calendar-date-range">{getDateRangeWeek()}</div>
          <div className="calendar-grid">
            {groupedEvents.map((events, i) => {
              return <WeekEventView launchModal={launchModal} events={events} key={i} />;
            })}
          </div>
          <Modal modalData={modalData} />
        </>
      )}
    </>
  );
}
export default WeekView;
const sortByDate = (events) => {
  events.sort(function (a, b) {
    return new Date(a.date) - new Date(b.date);
  });
  return events;
};