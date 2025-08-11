import { useEffect, useState } from "react";

function Clients() {
  const [clients, setClients] = useState([]);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Load clients on first load
  useEffect(() => {
    const storedClients = JSON.parse(localStorage.getItem("clients")) || [];
    setClients(storedClients);
  }, []);

  // Save clients to localStorage
  useEffect(() => {
    localStorage.setItem("clients", JSON.stringify(clients));
  }, [clients]);

  // Generate reliable unique ID (safer than Date.now)
  const generateId = () => {
    return `client-${Math.random().toString(36).substr(2, 9)}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    if (editingId) {
      setClients((prev) =>
        prev.map((c) => (c.id === editingId ? { ...c, name } : c))
      );
      setEditingId(null);
    } else {
      const newClient = {
        id: generateId(),
        name,
      };
      setClients([newClient, ...clients]);
    }

    setName("");
  };

  const handleEdit = (client) => {
    setName(client.name);
    setEditingId(client.id);
  };

  const handleDelete = (id) => {
    const confirm = window.confirm("Delete this client?");
    if (confirm) {
      setClients((prev) => prev.filter((c) => c.id !== id));
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-gray-800">My Clients</h2>

      <form onSubmit={handleSubmit} className="mb-6 flex gap-4">
        <input
          type="text"
          placeholder="Client Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border border-gray-300 p-2 rounded w-full"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          {editingId ? "Update" : "Add"}
        </button>
      </form>

      <ul className="space-y-2">
        {clients.map((client) => (
          <li
            key={client.id}
            className="bg-white p-3 shadow rounded border border-gray-200 flex justify-between items-center"
          >
            <span>{client.name}</span>
            <div className="space-x-2">
              <button
                onClick={() => handleEdit(client)}
                className="bg-yellow-400 text-white px-3 py-1 rounded"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(client.id)}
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

export default Clients;
