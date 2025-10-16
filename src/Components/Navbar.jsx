export default function Navbar({ onCompanyClick, onLogout }) {
  return (
    <nav className="flex justify-between items-center bg-blue-700 text-white px-6 py-4">
      <h1 className="text-xl font-bold">Movie Dashboard</h1>

      <div className="flex gap-3">
        <button
          onClick={onCompanyClick}
          className="bg-white text-blue-700 px-4 py-1 rounded-md hover:bg-gray-200"
        >
          Company Info
        </button>
        <button
          onClick={onLogout}
          className="bg-red-500 hover:bg-red-600 px-4 py-1 rounded-md"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
