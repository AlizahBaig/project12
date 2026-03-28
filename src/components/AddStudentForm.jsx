import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AddStudentForm({ onAddStudent }) {
  const [name, setName] = useState('');
  const [course, setCourse] = useState('');
  const [email, setEmail] = useState('');
  
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !course || !email) return;
    
    // Create new student object with a simple random S-ID
    const newStudent = {
      id: "S-" + Math.floor(1000 + Math.random() * 9000),
      name,
      course,
      email
    };
    
    // Lift state up by calling the parent's function
    onAddStudent(newStudent);
    
    // Redirect user to the student list page to see their new entry
    navigate('/list');
  };

  return (
    <div className="max-w-md mx-auto py-10">
      <div className="bg-white py-8 px-6 shadow rounded-lg border border-gray-100 sm:px-10">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Enroll New Student</h2>
        
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
            <div className="mt-1">
              <input 
                id="name" 
                type="text" 
                value={name} 
                onChange={(e) => setName(e.target.value)}
                required
                className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-
                gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors"
                placeholder="e.g. Ali Raza"
              />
            </div>
          </div>

          <div>
            <label htmlFor="course" className="block text-sm font-medium text-gray-700">Course / Program</label>
            <div className="mt-1">
              <input 
                id="course" 
                type="text" 
                value={course} 
                onChange={(e) => setCourse(e.target.value)}
                required
                className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 
                focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors"
                placeholder="e.g. Computer Science"
              />
            </div>
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
            <div className="mt-1">
              <input 
                id="email" 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)}
                required
                className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none 
                focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors"
                placeholder="student@portal.edu.pk"
              />
            </div>
          </div>

          <div className="pt-2">
            <button 
              type="submit" 
              className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-
              600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
            >
              Confirm Enrollment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
