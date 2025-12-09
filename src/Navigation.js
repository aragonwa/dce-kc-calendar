import { useEffect, useState } from "react";

function Navigation({ setView, view, setCurrentDate, currentDate, toggleFilters }) {
  const [todayClick, setTodayClick] = useState(false);
  useEffect(() => {
    if (setTodayClick) {
      const monthId = document.getElementById("today-month");
      const weekId = document.getElementById("today-week");
      const weekIdMobile = document.getElementById("today-week-mobile");
      if (monthId) {
        monthId.scrollIntoView({ behavior: "smooth", block: "start" });
        monthId.setAttribute("tabindex", "-1");
        monthId.focus({ focusVisible: true });
        monthId.removeAttribute("tabindex");
      }
      if (weekId) {
        weekId.scrollIntoView({ behavior: "smooth", block: "start" });
        weekId.setAttribute("tabindex", "-1");
        weekId.focus({ focusVisible: true });
        weekId.removeAttribute("tabindex");
      }
      if (weekIdMobile) {
        weekIdMobile.scrollIntoView({ behavior: "smooth", block: "start" });
        weekIdMobile.setAttribute("tabindex", "-1");
        weekIdMobile.focus({ focusVisible: true });
        weekIdMobile.removeAttribute("tabindex");
      }

      setTodayClick(false);
    }
  }, [todayClick]);
  const setDateToToday = () => {
    var d = new Date();
    d.setHours(0, 0, 0, 0);
    setCurrentDate(d);
    setTodayClick(true);
  };
  const setCurrentMonthPrevious = () => {
    var d = new Date(currentDate);
    d.setMonth(d.getMonth() - 1);
    d.setHours(0, 0, 0, 0);
    setCurrentDate(d);
  };
  const setCurrentMonthNext = () => {
    var d = new Date(currentDate);
    d.setMonth(d.getMonth() + 1);
    d.setHours(0, 0, 0, 0);
    setCurrentDate(d);
  };
  const setCurrentWeekNext = () => {
    var d = new Date(currentDate);
    d.setDate(d.getDate() + 7);

    d.setHours(0, 0, 0, 0);
    setCurrentDate(d);
  };
  const setCurrentWeekPrevious = () => {
    var d = new Date(currentDate);
    d.setDate(d.getDate() - 7);
    d.setHours(0, 0, 0, 0);
    setCurrentDate(d);
  };
  return (
    <div className="container">
      <div className="row" >
        <div
          className="btn-group"
          role="group"
          aria-label="Show Week or Month Buttons"
        >
          <button
            type="button"
            onClick={() => setView("week")}
            className={`btn btn-primary ${view === "week" ? "active" : ""}`}
            id="cal-week-btn"
          >
            Week
          </button>
          <button
            onClick={() => setView("month")}
            type="button"
            className={`btn btn-primary ${view === "month" ? "active" : ""}`}
            id="cal-month-btn"
          >
            Month
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            id="previous-btn"
            title={view === "month" ? "Previous month" : "Previous week"}
            onClick={
              view === "month"
                ? setCurrentMonthPrevious
                : setCurrentWeekPrevious
            }
          >
            <span className="material-icons" style={{ verticalAlign: "middle" }}>
              chevron_left
            </span>
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            id="next-btn"
            title={view === "month" ? "Next month" : "Next week"}
            onClick={
              view === "month" ? setCurrentMonthNext : setCurrentWeekNext
            }
          >
            <span className="material-icons" style={{ verticalAlign: "middle" }}>
              chevron_right
            </span>
          </button>
          <button
            type="button"
            className={`btn btn-primary`}
            id="today-btn"
            onClick={setDateToToday}
          >
            Today
          </button>
          <button
            type="button"
            className={`btn btn-primary`}
            id="filter-btn" title="Filter events"
            onClick={() => { toggleFilters(); }}>
            <span className="material-icons" style={{ verticalAlign: 'middle' }}>
              tune
            </span>
          </button>

        </div>
      </div>
    </div>
  );
}

export default Navigation;
