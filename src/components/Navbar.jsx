import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="bg-white shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex-shrink-0 flex items-center">
            <h1 className="text-xl font-bold text-indigo-600">University Portal</h1>
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/" className="text-gray-700 hover:text-indigo-600 font-medium px-3 py-2 rounded-md transition">Profiles</Link>
            <Link to="/list" className="text-gray-700 hover:text-indigo-600 font-medium px-3 py-2 rounded-md transition">Student List</Link>
            <Link to="/add" className="text-gray-700 hover:text-indigo-600 font-medium px-3 py-2 rounded-md transition">Add Student</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
