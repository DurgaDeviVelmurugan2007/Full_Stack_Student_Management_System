
import { useState, useEffect, useCallback } from 'react';
import './App.css';

const API_URL = 'http://localhost:3000/api/students';

function App() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const [newStudent, setNewStudent] = useState({
    name: '',
    email: '',
    age: '',
    course: ''
  });

  const [editingId, setEditingId] = useState(null);

  const [editStudent, setEditStudent] = useState({
    name: '',
    email: '',
    age: '',
    course: ''
  });

  // Fetch students from MySQL
  const loadStudents = useCallback(async () => {
    try {
      setLoading(true);

      const response = await fetch(API_URL);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Unable to fetch students');
      }

      setStudents(data);
      setError('');

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStudents();
  }, [loadStudents]);

  // Add student to MySQL
  const handleAddStudent = async (e) => {
    e.preventDefault();

    try {
      setError('');
      setMessage('');

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...newStudent,
          age: newStudent.age === ''
            ? null
            : Number(newStudent.age)
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Unable to add student');
      }

      setNewStudent({
        name: '',
        email: '',
        age: '',
        course: ''
      });

      setMessage('Student added successfully!');
      await loadStudents();

    } catch (err) {
      setError(err.message);
    }
  };

  // Start editing
  const handleEdit = (student) => {
    setEditingId(student.id);

    setEditStudent({
      name: student.name,
      email: student.email,
      age: student.age ?? '',
      course: student.course || ''
    });
  };

  // Update student in MySQL
  const handleUpdate = async () => {
    try {
      setError('');
      setMessage('');

      const response = await fetch(`${API_URL}/${editingId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...editStudent,
          age: editStudent.age === ''
            ? null
            : Number(editStudent.age)
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Unable to update student');
      }

      setEditingId(null);
      setMessage('Student updated successfully!');
      await loadStudents();

    } catch (err) {
      setError(err.message);
    }
  };

  // Delete student from MySQL
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this student?'
    );

    if (!confirmDelete) return;

    try {
      setError('');
      setMessage('');

      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Unable to delete student');
      }

      setMessage('Student deleted successfully!');
      await loadStudents();

    } catch (err) {
      setError(err.message);
    }
  };

  // Search students
  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">

      <aside className="sidebar">
        <h2>🎓 StudentMS</h2>
        <p className="active">Dashboard</p>
        <p>Students</p>
        <p>Settings</p>
      </aside>

      <main className="main">

        <header>
          <h1>Student Dashboard</h1>
          <p>Welcome to Student Management System</p>
        </header>

        <section className="stats">
          <div className="stat-card">
            <h3>Total Students</h3>
            <h1>{students.length}</h1>
          </div>

          <div className="stat-card">
            <h3>System Status</h3>
            <h1>Active</h1>
          </div>
        </section>

        {error && (
          <p style={{ color: 'red', marginBottom: '15px' }}>
            {error}
          </p>
        )}

        {message && (
          <p style={{ color: 'green', marginBottom: '15px' }}>
            {message}
          </p>
        )}

        <section className="student-section">
          <h2>Add New Student</h2>

          <form onSubmit={handleAddStudent}>

            <input
              type="text"
              placeholder="Student Name"
              value={newStudent.name}
              onChange={(e) => setNewStudent({
                ...newStudent,
                name: e.target.value
              })}
              required
            />

            <input
              type="email"
              placeholder="Email Address"
              value={newStudent.email}
              onChange={(e) => setNewStudent({
                ...newStudent,
                email: e.target.value
              })}
              required
            />

            <input
              type="number"
              min="1"
              placeholder="Age (optional)"
              value={newStudent.age}
              onChange={(e) => setNewStudent({
                ...newStudent,
                age: e.target.value
              })}
            />

            <input
              type="text"
              placeholder="Course"
              value={newStudent.course}
              onChange={(e) => setNewStudent({
                ...newStudent,
                course: e.target.value
              })}
              required
            />

            <button type="submit">Add Student</button>

          </form>
        </section>

        <section className="student-section">
          <h2>Student Records</h2>

          <input
            type="text"
            placeholder="Search students..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {loading ? (
            <p>Loading students...</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Age</th>
                  <th>Course</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.id}>

                    <td>{student.id}</td>

                    <td>
                      {editingId === student.id ? (
                        <input
                          value={editStudent.name}
                          onChange={(e) => setEditStudent({
                            ...editStudent,
                            name: e.target.value
                          })}
                          required
                        />
                      ) : student.name}
                    </td>

                    <td>
                      {editingId === student.id ? (
                        <input
                          type="email"
                          value={editStudent.email}
                          onChange={(e) => setEditStudent({
                            ...editStudent,
                            email: e.target.value
                          })}
                          required
                        />
                      ) : student.email}
                    </td>

                    <td>
                      {editingId === student.id ? (
                        <input
                          type="number"
                          min="1"
                          value={editStudent.age}
                          onChange={(e) => setEditStudent({
                            ...editStudent,
                            age: e.target.value
                          })}
                        />
                      ) : student.age ?? '-'}
                    </td>

                    <td>
                      {editingId === student.id ? (
                        <input
                          value={editStudent.course}
                          onChange={(e) => setEditStudent({
                            ...editStudent,
                            course: e.target.value
                          })}
                        />
                      ) : student.course}
                    </td>

                    <td>
                      {editingId === student.id ? (
                        <>
                          <button
                            type="button"
                            onClick={handleUpdate}
                          >
                            Save
                          </button>

                          <button
                            type="button"
                            onClick={() => setEditingId(null)}
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => handleEdit(student)}
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDelete(student.id)}
                          >
                            Delete
                          </button>
                        </>
                      )}
                    </td>

                  </tr>
                ))}

                {!loading && filteredStudents.length === 0 && (
                  <tr>
                    <td colSpan="6">No students found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          )}

        </section>

      </main>
    </div>
  );
}

export default App;
