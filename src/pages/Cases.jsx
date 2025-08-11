import { useState, useEffect } from "react";

function Cases() {
  const [clients, setClients] = useState([]);
  const [cases, setCases] = useState([]);
  const [title, setTitle] = useState("");
  const [selectedClientId, setSelectedClientId] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    const storedClients = JSON.parse(localStorage.getItem("clients")) || [];
    const storedCases = JSON.parse(localStorage.getItem("cases")) || [];
    setClients(storedClients);
    setCases(storedCases);
  }, []);

  useEffect(() => {
    localStorage.setItem("cases", JSON.stringify(cases));
  }, [cases]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !selectedClientId) return;

    if (editingId) {
      setCases((prev) =>
        prev.map((c) =>
          c.id === editingId ? { ...c, title, clientId: selectedClientId } : c
        )
      );
      setEditingId(null);
    } else {
      const newCase = {
        id: Date.now(),
        title,
        clientId: selectedClientId,
      };
      setCases([newCase, ...cases]);
    }

    setTitle("");
    setSelectedClientId("");
  };

  const handleEdit = (caseItem) => {
    setTitle(caseItem.title);
    setSelectedClientId(caseItem.clientId);
    setEditingId(caseItem.id);
  };

  const handleDelete = (id) => {
    const confirm = window.confirm("Delete this case?");
    if (confirm) {
      setCases((prev) => prev.filter((c) => c.id !== id));
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Case Management</h2>

      <form
        onSubmit={handleSubmit}
        className="mb-6 flex flex-col gap-4 md:flex-row"
      >
        <input
          type="text"
          placeholder="Case Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2 rounded flex-1"
        />
        <select
          value={selectedClientId}
          onChange={(e) => setSelectedClientId(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">Select Client</option>
          {clients.map((client) => (
            <option key={client.id} value={client.id}>
              {client.name}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          {editingId ? "Update" : "Add"}
        </button>
      </form>

      <ul className="space-y-2">
        {cases.map((c) => (
          <li
            key={c.id}
            className="bg-white p-4 shadow rounded border border-gray-200 flex justify-between items-center"
          >
            <div>
              <p className="font-semibold">{c.title}</p>
              <p className="text-sm text-gray-500">
                Client:{" "}
                {clients.find((cl) => cl.id === c.clientId)?.name || "Unknown"}
              </p>
            </div>
            <div className="space-x-2">
              <button
                onClick={() => handleEdit(c)}
                className="bg-yellow-400 text-white px-3 py-1 rounded"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(c.id)}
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

export default Cases;
