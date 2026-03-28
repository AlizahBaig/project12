export default function StudentList({ students }) {
  return (
    <div className="py-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Student Directory</h2>
      <div className="bg-white shadow overflow-hidden rounded-lg">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">ID</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Course</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Email</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {students.map((student, idx) => (
                <tr key={student.id} className={idx % 2 === 0 ? 'bg-white hover:bg-gray-50' : 'bg-gray-50 hover:bg-gray-100'}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{student.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{student.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{student.course}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 border-l border-transparent hidden sm:table-cell">{student.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {students.length === 0 && <div className="p-6 text-center text-gray-500">No records available.</div>}
      </div>
    </div>
  );
}

