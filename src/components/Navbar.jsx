function Navbar() {
  const user = JSON.parse(localStorage.getItem("user")); // ✅ This line gets user info from storage

  return (
    <div className="bg-white p-4 shadow flex justify-between items-center">
      {/* Left: App Title */}
      <h1 className="text-xl font-bold text-blue-600">Advocates System</h1>

      {/* Right: Logged-in User Info + Logout */}
      <div className="flex items-center space-x-4">
        {user && (
          <p className="text-sm text-gray-700">
            Logged in as: <span className="font-semibold">{user.username}</span>{" "}
            ({user.role})
          </p>
        )}

        <button
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          onClick={() => {
            localStorage.removeItem("user");
            window.location.href = "/";
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;
