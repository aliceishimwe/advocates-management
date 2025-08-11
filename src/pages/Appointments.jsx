import { useEffect, useState } from "react";

function Appointments() {
  const [clients, setClients] = useState([]);
  const [cases, setCases] = useState([]);
  const [appointments, setAppointments] = useState([]);

  // form state
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [type, setType] = useState("client"); // "client" or "case"
  const [linkedId, setLinkedId] = useState("");
  const [editingId, setEditingId] = useState(null);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    setClients(JSON.parse(localStorage.getItem("clients")) || []);
    setCases(JSON.parse(localStorage.getItem("cases")) || []);
    setAppointments(JSON.parse(localStorage.getItem("appointments")) || []);
  }, []);

  useEffect(() => {
    localStorage.setItem("appointments", JSON.stringify(appointments));
  }, [appointments]);

  // helper: generate id
  const genId = () => `appt-${Math.random().toString(36).slice(2, 9)}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !date || !time || !linkedId)
      return alert("Please fill all fields.");

    const datetime = new Date(`${date}T${time}`).toISOString();

    if (editingId) {
      setAppointments((prev) =>
        prev.map((a) =>
          a.id === editingId
            ? { ...a, title, date: datetime, type, linkedId }
            : a
        )
      );
      setEditingId(null);
    } else {
      const newAppt = {
        id: genId(),
        title,
        date: datetime,
        type,
        linkedId,
        createdBy: user?.username || "unknown",
      };
      setAppointments([newAppt, ...appointments]);
    }

    // reset form
    setTitle("");
    setDate("");
    setTime("");
    setType("client");
    setLinkedId("");
  };

  const handleEdit = (a) => {
    setTitle(a.title);
    const dt = new Date(a.date);
    // format yyyy-mm-dd and hh:mm
    const yyyy = dt.toISOString().slice(0, 10);
    const hhmm = dt.toTimeString().slice(0, 5);
    setDate(yyyy);
    setTime(hhmm);
    setType(a.type);
    setLinkedId(a.linkedId);
    setEditingId(a.id);
  };

  const handleDelete = (id) => {
    if (!confirm("Delete this appointment?")) return;
    setAppointments((prev) => prev.filter((p) => p.id !== id));
  };

  // role-based view: admin sees all, advocate sees only created by them
  const visibleAppointments =
    user?.role === "admin"
      ? appointments
      : appointments.filter((a) => a.createdBy === user?.username);

  // sort upcoming first
  visibleAppointments.sort((a, b) => new Date(a.date) - new Date(b.date));

  // helper to get linked name
  const getLinkedName = (appt) => {
    if (appt.type === "client") {
      const c = clients.find((x) => x.id === appt.linkedId);
      return c ? c.name : "Unknown client";
    } else {
      const cs = cases.find((x) => x.id === appt.linkedId);
      return cs ? cs.title : "Unknown case";
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Appointments</h2>

      <form onSubmit={handleSubmit} className="mb-6 grid gap-3 md:grid-cols-4">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title (e.g., Hearing at Court A)"
          className="border p-2 rounded col-span-2"
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border p-2 rounded"
        />
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="border p-2 rounded"
        />

        <div className="flex gap-2 items-center">
          <label className="text-sm">Link to</label>
          <select
            value={type}
            onChange={(e) => {
              setType(e.target.value);
              setLinkedId("");
            }}
            className="border p-2 rounded"
          >
            <option value="client">Client</option>
            <option value="case">Case</option>
          </select>
        </div>

        <div className="md:col-span-3">
          <select
            value={linkedId}
            onChange={(e) => setLinkedId(e.target.value)}
            className="border p-2 rounded w-full"
          >
            <option value="">
              Select {type === "client" ? "Client" : "Case"}
            </option>
            {type === "client"
              ? clients.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))
              : cases.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
          </select>
        </div>

        <div className="md:col-span-4 flex gap-2">
          <button className="bg-blue-500 text-white px-4 py-2 rounded">
            {editingId ? "Update" : "Add Appointment"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                // reset
                setEditingId(null);
                setTitle("");
                setDate("");
                setTime("");
                setType("client");
                setLinkedId("");
              }}
              className="bg-gray-300 px-4 py-2 rounded"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <h3 className="text-lg font-semibold mb-2">Upcoming</h3>

      <ul className="space-y-3">
        {visibleAppointments.length === 0 && (
          <li className="text-sm text-gray-500">No appointments found.</li>
        )}
        {visibleAppointments.map((a) => (
          <li
            key={a.id}
            className="bg-white p-3 shadow rounded flex justify-between items-start"
          >
            <div>
              <div className="font-semibold">{a.title}</div>
              <div className="text-sm text-gray-600">
                {new Date(a.date).toLocaleString()} — {getLinkedName(a)}
              </div>
              <div className="text-xs text-gray-500">
                Created by: {a.createdBy}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <button
                onClick={() => handleEdit(a)}
                className="bg-yellow-400 text-white px-3 py-1 rounded"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(a.id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Appointments;
