import { Modal } from './Modal';
import { MultiModal } from './MultiModal';
import { useState, useEffect } from 'react';

function MonthView({ currentDate, events }) {
  const datesInMonth = (month, year) => {
    return new Date(year, month + 1, 0).getDate();
  };
  const lastDayOfMonth = (year, month) => {
    return new Date(year, month, 0);
  };
  const sortByDate = (events) => {
    events.sort(function (a, b) {
      return new Date(a.date) - new Date(b.date);
    });
    return events;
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
  const filterByMonth = (events) => {
    const month = currentDate.getMonth() + 1;
    const year = currentDate.getFullYear();
    const first = new Date(`${month}/1/${year}`);
    const last = new Date(`${month}/${lastDayOfMonth(year, month).getDate()}/${year}`);
    const filterEvents = events.filter(function (event) {
      return (
        new Date(event.date) >= new Date(first) &&
        new Date(event.date) <= new Date(last)
      );
    });
    return filterEvents;
  };
  const searchMonthEvents = (nameKey, myArray) => {
    for (var i = 0; i < myArray.length; i++) {
      if (new Date(myArray[i].key).getTime() === nameKey.getTime()) {
        return myArray[i];
      }
    }
  };
  const getDateRangeMonth = () => {
    const options = { month: "long", year: "numeric" };
    const string = new Date(currentDate).toLocaleString("en-US", options);
    return `${string}`;
  };
  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  const filteredEvents = filterByMonth(sortByDate(events));
  const groupedEvents = groupBy(filteredEvents, "date");
  const datesList = datesInMonth(
    currentDate.getMonth(),
    currentDate.getFullYear()
  );
  const datesArray = [];
  for (let i = 1; i <= datesList; i++) {
    const searchEvents = searchMonthEvents(
      new Date(
        `${currentDate.getMonth() + 1}/${i}/${currentDate.getFullYear()}`
      ),
      groupedEvents
    );
    if (searchEvents) {
      datesArray.push(searchEvents);
    } else {
      const data = {
        key: `${currentDate.getMonth() + 1}/${i}/${currentDate.getFullYear()}`,
        values: [],
      };
      datesArray.push(data);
    }
  }

  const [modalData, setModalData] = useState({});
  const [previousElement, setPreviousElement] = useState(null);
  useEffect(() => {
    // When modal closes, return focus to the triggering element
    window.$('#exampleModal').on('hidden.bs.modal', function () {
      if (previousElement) previousElement.focus({ focusVisible: true });
    });
  }, [previousElement]);
  useEffect(() => {
    window.$('#exampleMultiModal').on('hidden.bs.modal', function () {
      if (previousElement) previousElement.focus({ focusVisible: true });
    });
  }, [previousElement]);
  // Earl copied these lines 91 - 97 from WeekView.js. It looks like this used to have a modal but was removed in favor of multimodal
  const launchModal = (e, key) => {
    e.preventDefault();
    setPreviousElement(e.target);
    setModalData(events.filter(item => { return item.id === key; })[0]);
    window.$('#exampleModal').modal();
  };

  const [multiModalData, setMultiModalData] = useState({});

  const launchMultiModal = (e, eventsData, date) => {
    e.preventDefault();
    var allData = {};
    allData.events = eventsData;
    allData.date = date;
    setPreviousElement(e.target);
    setMultiModalData(allData);
    window.$('#exampleMultiModal').modal();
  };

  return (
    <>

      <div className="calendar-date-range">{getDateRangeMonth()}</div>

      {filteredEvents.length <= 0 ? (
        <div className="calendar-event-details" style={{ alignSelf: "stretch" }}>
          <div className="calendar-event-title" style={{ paddingLeft: "12px" }}>
            Nothing scheduled this month
          </div>
        </div>
      ) : (
        <>
          <div className="calendar-month-grid calendar-new" >
            {datesArray.map((event, i) => {
              const eventLength = event.values.length;
              const eventDate = new Date(event.key).getDate() + " - " + days[new Date(event.key).getDay()].slice(0, 3);
              const classes =
                event.values.length <= 0
                  ? `calendar-month-event d-none d-lg-block`
                  : `calendar-month-event `;
              const eventClasses =
                event.values.length <= 0
                  ? `no-events`
                  : `has-events `;
              return (
                <>
                  <div
                    key={i}
                    className={classes}
                    style={
                      i === 0
                        ? { gridColumn: new Date(event.key).getDay() + 1 }
                        : {}
                    }
                  >
                    <div
                      className="calendar-month-date "
                      id={new Date(event.key).toLocaleDateString() ===
                        new Date().toLocaleDateString() ? "today-month" : ""}
                      style={
                        new Date(event.key).toLocaleDateString() ===
                          new Date().toLocaleDateString()
                          ? {
                            color: "white",
                            backgroundColor: "var(--primary)",
                          }
                          : {}
                      }
                    >
                      {new Date(event.key).getDate()} -{" "}
                      {days[new Date(event.key).getDay()].slice(0, 3)}
                    </div>
                    {event.values.slice(0, 3).map((evt, i) => {
                      return (
                        <div key={i} className="calendar-month-details">
                          <a className="calendar-event-link" onClick={(e) => launchModal(e, evt.id)} href="#">{evt.event}</a>
                        </div>
                      );
                    })}
                    <div
                      className={eventClasses}
                    >
                      {eventLength === 0 ? <div dangerouslySetInnerHTML={{ __html: "No events" }} /> : ""}
                      {eventLength > 1 ? <button type="button" onClick={(e) => { launchMultiModal(e, event.values, eventDate); }} className={`show-events-btn btn btn-secondary`} dangerouslySetInnerHTML={{ __html: "Show events - " + eventLength }} /> : ""}
                      {eventLength === 1 ? (<a href="#" onClick={(e) => launchModal(e, event.values[0].id)}>Show event</a>) : ""}
                    </div>
                  </div>
                </>
              );
            })}
          </div>
          <Modal modalData={modalData} />
          <MultiModal modalData={multiModalData} launchModal={launchModal} setPreviousElement={setPreviousElement} />

        </>
      )}
    </>
  );
}
export default MonthView;
