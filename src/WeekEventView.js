const WeekEventView = ({ events, launchModal }) => {
  // Helper to parse m/d/yyyy string
  const parseMDY = (dateStr) => {
    if (!dateStr || typeof dateStr !== 'string') {
      return { month: 0, day: '', year: '' };
    }
    const parts = dateStr.split('/');
    if (parts.length !== 3) {
      return { month: 0, day: '', year: '' };
    }
    const [month, day, year] = parts.map(Number);
    return { month: month - 1, day, year };
  };

  // If events is an array, render all days in the week
  if (Array.isArray(events)) {
    return (
      <div className="week-view-grid">
        {events.map((day, idx) => {
          const { month, day: d, year } = parseMDY(day.key);
          return (
            <div className="week-day" key={day.key || idx}>
              <div
                className="calendar-date"
                id={(month === new Date().getMonth() && d === new Date().getDate() && year === new Date().getFullYear()) ? "today-week" : ""}
                style={(month === new Date().getMonth() && d === new Date().getDate() && year === new Date().getFullYear()) ? { color: "white", backgroundColor: "var(--primary)" } : {}}
              >
                <div className="calendar-date-month">{getMonthName(month).substring(0, 3)}</div>
                <div className="calendar-date-date">{d}</div>
              </div>
              <div className="event-grid">
                {(Array.isArray(day.values) && day.values.length > 0) ? (
                  day.values.map((event, i) => (
                    <div className="calendar-event" key={i}>
                      <div className="calendar-date">
                        <div className="calendar-date-month">{getMonthName(month).substring(0, 3)}</div>
                        <div className="calendar-date-date">{d}</div>
                      </div>
                      <div className="calendar-event-details">
                        <div className="calendar-event-title">{event.event}</div>
                        <a className="calendar-event-link" onClick={(e) => { launchModal(e, event.id); }} href="#">View More</a>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="calendar-event no-events">
                    <div className="calendar-date"
                      id={(month === new Date().getMonth() && d === new Date().getDate() && year === new Date().getFullYear()) ? "today-week-mobile" : ""}
                      style={(month === new Date().getMonth() && d === new Date().getDate() && year === new Date().getFullYear()) ? { color: "white", backgroundColor: "var(--primary)" } : {}}>
                      <div className="calendar-date-month">{getMonthName(month).substring(0, 3)}</div>
                      <div className="calendar-date-date">{d}</div>
                    </div>
                    <div className="calendar-event-details">
                      <div className="calendar-event-title">No events</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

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
                    ? { color: "white", backgroundColor: "var(--primary)"}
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