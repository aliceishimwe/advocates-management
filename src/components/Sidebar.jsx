import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-64 h-screen bg-gray-800 text-white p-4">
      <nav className="flex flex-col space-y-4">
        <Link to="/" className="hover:text-blue-400">
          Login
        </Link>
        <Link to="/dashboard" className="hover:text-blue-400">
          Dashboard
        </Link>
        <Link to="/clients" className="hover:text-blue-400">
          Clients
        </Link>
        <Link to="/cases" className="hover:text-blue-400">
          Cases
        </Link>

        <Link to="/documents" className="hover:text-blue-400">
          Documents
        </Link>
        <Link to="/appointments" className="hover:text-blue-400">
          Appointments
        </Link>
        <Link to="/calendar" className="hover:text-blue-400">
          Calendar
        </Link>

        {/* Add more links as you create pages */}
      </nav>
    </div>
  );
}
export default Sidebar;
