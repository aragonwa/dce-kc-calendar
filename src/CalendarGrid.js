import WeekView from "./WeekView";
import MonthView from "./MonthView";
function CalendarGrid({ data, view, currentDate }) {
  return (
    <div className="js-cal-view">
      {view === "week" ? (
        <WeekView currentDate={currentDate} events={data} />
      ) : (
        <MonthView currentDate={currentDate} events={data} />
      )}
    </div>
  );
}
export default CalendarGrid;
