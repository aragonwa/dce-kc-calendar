function EventCard({ event }) {
  // Need two versions
  return (
    <>
      <div className="calendar-date">
        <div className="calendar-date-month">{event.month}</div>
        <div className="calendar-date-date">{event.date}</div>
      </div>
      <div className="event-grid">
        <div className="calendar-event">
          <div className="calendar-date">
            <div className="calendar-date-month">{event.month}</div>
            <div className="calendar-date-date">{event.date}</div>
          </div>

          <div className="calendar-event-details">
            <div className="calendar-event-title">{event.title}</div>
            <a className="calendar-event-link" href={event.linkUrl}>
              View More
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
export default EventCard;
