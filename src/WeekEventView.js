

const WeekEventView = ({ events, launchModal }) => {

  return (
    <>
      <div
        className="calendar-date"
        id={new Date(events.key).toLocaleDateString() ===
          new Date().toLocaleDateString() ? "today-week" : ""}
        style={
          new Date(events.key).toLocaleDateString() ===
            new Date().toLocaleDateString()
            ? { color: "white", backgroundColor: "var(--primary)" }
            : {}
        }
      >
        <div className="calendar-date-month">
          {getMonthName(new Date(events.key).getMonth()).substring(0, 3)}
        </div>
        <div className="calendar-date-date">
          {new Date(events.key).getDate()}
        </div>
      </div>
      <div className="event-grid">
        {events.values.map((event, i) => {
          return (
            <div className="calendar-event" key={i}>
              <div
                className="calendar-date"
                id={new Date(events.key).toLocaleDateString() ===
                  new Date().toLocaleDateString() ? "today-week-mobile" : ""}
                style={
                  new Date(events.key).toLocaleDateString() ===
                    new Date().toLocaleDateString()
                    ? { color: "white", backgroundColor: "var(--primary)" }
                    : {}
                }
              >
                <div className="calendar-date-month">
                  {getMonthName(new Date(event.date).getMonth()).substring(
                    0,
                    3
                  )}
                </div>
                <div className="calendar-date-date">
                  {new Date(events.key).getDate()}
                </div>
              </div>
              <div className="calendar-event-details">
                <div className="calendar-event-title">{event.event}</div>
                <a className="calendar-event-link" onClick={(e) => { launchModal(e, event.id); }} href='#'>
                  View More
                </a>
              </div>
            </div>

          );
        })}
        
      </div>
    </>
  );
};
export default WeekEventView;
const getMonthName = (monthIndex) => {
  var months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  return months[monthIndex];
};