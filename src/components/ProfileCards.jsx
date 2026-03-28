export default function ProfileCards({ students }) {
  return (
    <div className="py-8 text-center sm:text-left">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Student Profiles</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {students.map(student => (
          <div key={student.id} className="bg-white shadow rounded-lg overflow-hidden border border-gray-100 flex flex-col items-center p-6 
          hover:shadow-lg transition-shadow">
            <div className="h-20 w-20 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 text-3xl font-bold mb-4">
              {student.name.charAt(0)}
            </div>
            <h3 className="text-xl font-semibold text-gray-900">{student.name}</h3>
            <p className="text-sm font-medium text-gray-500 mb-2">{student.course}</p>
            <p className="text-xs text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">{student.email}</p>
          </div>
        ))}
      </div>
      {students.length === 0 && <p className="text-gray-500">No students found.</p>}
    </div>
  );
}


