import { useState, useEffect } from "react";

function Documents() {
  const [cases, setCases] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [selectedCaseId, setSelectedCaseId] = useState("");
  const [file, setFile] = useState(null);

  // Load data from localStorage
  useEffect(() => {
    const storedCases = JSON.parse(localStorage.getItem("cases")) || [];
    const storedDocs = JSON.parse(localStorage.getItem("documents")) || [];
    setCases(storedCases);
    setDocuments(storedDocs);
  }, []);

  // Save documents to localStorage
  useEffect(() => {
    localStorage.setItem("documents", JSON.stringify(documents));
  }, [documents]);

  const handleUpload = (e) => {
    e.preventDefault();
    if (!file || !selectedCaseId) return;

    const newDoc = {
      id: Date.now(),
      caseId: selectedCaseId,
      name: file.name,
      url: URL.createObjectURL(file),
    };

    setDocuments([newDoc, ...documents]);
    setFile(null);
    setSelectedCaseId("");
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm("Delete this document?");
    if (confirmDelete) {
      setDocuments(documents.filter((doc) => doc.id !== id));
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Documents</h2>

      <form
        onSubmit={handleUpload}
        className="mb-6 flex flex-col gap-4 md:flex-row"
      >
        <select
          value={selectedCaseId}
          onChange={(e) => setSelectedCaseId(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">Select Case</option>
          {cases.map((c) => (
            <option key={c.id} value={c.id}>
              {c.title}
            </option>
          ))}
        </select>

        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          className="border p-2 rounded"
        />

        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Upload
        </button>
      </form>

      <ul className="space-y-2">
        {documents.map((doc) => (
          <li
            key={doc.id}
            className="bg-white p-3 shadow rounded border flex justify-between items-center"
          >
            <a
              href={doc.url}
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 underline"
            >
              {doc.name}
            </a>
            <button
              onClick={() => handleDelete(doc.id)}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Documents;
