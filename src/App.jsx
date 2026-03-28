import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProfileCards from './components/ProfileCards';
import StudentList from './components/StudentList';
import AddStudentForm from './components/AddStudentForm';

function App() {
  // Lifting state up: The student data is stored here in the parent so that
  // all child components (ProfileCards, StudentList, AddStudentForm) can access or modify it.
  const [students, setStudents] = useState([
    { id: 'S-1001', name: 'Alizah Baig', course: 'Computer Science', email: 'lizz@portal.edu.pk' },
    { id: 'S-1002', name: 'Anas Patel', course: 'Software Engineering', email: 'arp@portal.edu.pk' },
    { id: 'S-1003', name: 'Neha saloo', course: 'Data Science', email: 'nina@portal.edu.pk' }
  ]);

  // Function to add a new student, passed to AddStudentForm
  const handleAddStudent = (newStudent) => {
    setStudents([...students, newStudent]);
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100 font-sans">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Routes>
            {/* Route 1: Home page showing profile cards */}
            <Route path="/" element={<ProfileCards students={students} />} />

            {/* Route 2: Table view showing student list */}
            <Route path="/list" element={<StudentList students={students} />} />

            {/* Route 3: Form to add a new student */}
            <Route path="/add" element={<AddStudentForm onAddStudent={handleAddStudent} />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
