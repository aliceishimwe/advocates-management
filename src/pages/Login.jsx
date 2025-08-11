import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [role, setRole] = useState("advocate");
  const navigate = useNavigate(); // ✅ You must have this to redirect

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Save user info to localStorage
    localStorage.setItem(
      "user",
      JSON.stringify({
        username,
        role,
      })
    );

    // ✅ Redirect to dashboard after login
    navigate("/dashboard"); // <<== THIS is the line you asked about
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 shadow-md rounded w-80"
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">
          Login
        </h2>

        <input
          type="text"
          placeholder="Username"
          className="w-full mb-4 p-2 border border-gray-300 rounded"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <select
          className="w-full mb-4 p-2 border border-gray-300 rounded"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="admin">Admin</option>
          <option value="advocate">Advocate</option>
        </select>

        <button
          type="submit"
          className="bg-blue-500 text-white w-full py-2 rounded hover:bg-blue-600"
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;
