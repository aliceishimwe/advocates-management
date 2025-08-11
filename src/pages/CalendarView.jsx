import { useEffect, useState, useMemo } from "react";
import { Calendar, dateFnsLocalizer } from "react-big-calendar";
import { format, parse, startOfWeek, getDay } from "date-fns";
import enUS from "date-fns/locale/en-US";
import "react-big-calendar/lib/css/react-big-calendar.css";

const locales = {
  "en-US": enUS,
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek: () => startOfWeek(new Date(), { weekStartsOn: 1 }),
  getDay,
  locales,
});

function CalendarView() {
  const [appointments, setAppointments] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const storedAppointments =
      JSON.parse(localStorage.getItem("appointments")) || [];
    // role-based filter
    const visible =
      user?.role === "admin"
        ? storedAppointments
        : storedAppointments.filter((a) => a.createdBy === user?.username);

    setAppointments(visible);
  }, [user]);

  // map appointments to calendar events
  const events = useMemo(() => {
    return appointments.map((a) => {
      const start = new Date(a.date);
      const end = new Date(start.getTime() + 60 * 60 * 1000); // default 1hr
      return {
        id: a.id,
        title: a.title,
        start,
        end,
      };
    });
  }, [appointments]);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Appointments Calendar</h2>
      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        style={{ height: 600 }}
        views={["month", "week"]}
        defaultView="month"
      />
    </div>
  );
}

export default CalendarView;
