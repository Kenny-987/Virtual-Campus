'use client'
import { faEdit, faPlus, faSearch, faTrash } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React,{useState,useEffect} from 'react'


const Students = () => {
    const [students, setStudents] = useState([]);
    const [loading,setLoading] = useState(false)

      useEffect(()=>{
        const fetchData = async()=>{
            setLoading(true)
            try {
                const studentresponse = await fetch('http://localhost:3000/admin/students',{
                    method:'GET',
                    headers: {
                        'Content-Type': 'application/json'
                      },
                })
                const data = await studentresponse.json()
                setStudents(data)
                console.log('====================================');
                console.log(data);
                console.log('====================================');
                const eventsresponse = await fetch('')
            } catch (error) {
                console.error(error)
            }finally{
                setLoading(false)
            }
        
        }
        fetchData()
    },[])
      const [searchTerm, setSearchTerm] = useState('');
      const [showStudentForm, setShowStudentForm] = useState(false);
      const [showEventForm, setShowEventForm] = useState(false);
      const [showCourseForm, setShowCourseForm] = useState(false);
      const [editingStudent, setEditingStudent] = useState(null);
      const [editingEvent, setEditingEvent] = useState(null);
      const [studentForm, setStudentForm] = useState({
        fullname: '', email: '', course: '', college_id: '',password:'', 
      });


      const resetStudentForm = () => {
        setStudentForm({ name: '', email: '', major: '', year: 'Freshman', gpa: '', status: 'Active' });
        setEditingStudent(null);
      };


      const handleAddStudent = async()=>{
        try {
            const response = await fetch('http://localhost:3000/admin/addstudent',{
                method:'POST',
                headers: {
                    'Content-Type': 'application/json'
                  },
                body: JSON.stringify(studentForm)
            })
            if(response.ok){
                alert('data added')
                const data = await response.json()
                // setStudents(prev=>prev,...data)
            }
        } catch (error) {
            console.error(error)
        }
      }

      const filteredStudents = students.filter(student =>
        student.fullname.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.course.toLowerCase().includes(searchTerm.toLowerCase())
      );
      if(loading){
        return <div>..loading</div>
      }
  return (
    <div>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
      <h2 style={{ fontSize: '2rem', fontWeight: '700', color: 'white', margin: 0 }}>Student Management</h2>
      <button
        onClick={() => setShowStudentForm(true)}
        style={{
          background: 'linear-gradient(135deg, #4ade80, #22c55e)',
          color: 'white',
          border: 'none',
          padding: '0.75rem 1.5rem',
          borderRadius: '12px',
          fontSize: '1rem',
          fontWeight: '600',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          boxShadow: '0 4px 20px rgba(74, 222, 128, 0.3)',
          transition: 'transform 0.2s ease'
        }}
        onMouseEnter={e => e.target.style.transform = 'translateY(-2px)'}
        onMouseLeave={e => e.target.style.transform = 'translateY(0)'}
      >
        <FontAwesomeIcon icon={faPlus} size={20} />
        Add Student
      </button>
    </div>

    {/* Search */}
    <div style={{ marginBottom: '1.5rem' }}>
      <div style={{ position: 'relative', maxWidth: '400px' }}>
        <FontAwesomeIcon icon={faSearch} size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#718096' }} />
        <input
          type="text"
          placeholder="Search students..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: '100%',
            padding: '0.75rem 1rem 0.75rem 3rem',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '12px',
            fontSize: '1rem',
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            outline: 'none'
          }}
        />
      </div>
    </div>

    {/* Students Table */}
    <div style={{
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(20px)',
      borderRadius: '20px',
      padding: '2rem',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      overflow: 'auto'
    }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            {['Name', 'Email', 'Course', 'Student ID'].map(header => (
              <th key={header} style={{
                padding: '1rem',
                textAlign: 'left',
                borderBottom: '2px solid #e2e8f0',
                fontSize: '0.875rem',
                fontWeight: '600',
                color: '#4a5568',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filteredStudents.map(student => (
            <tr key={student.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
              <td style={{ padding: '1rem', fontWeight: '500', color: '#2d3748' }}>{student.fullname}</td>
              <td style={{ padding: '1rem', color: '#718096' }}>{student.email}</td>
              <td style={{ padding: '1rem', color: '#718096' }}>{student.course}</td>
              <td style={{ padding: '1rem', color: '#718096' }}>{student.college_id}</td>
              {/* <td style={{ padding: '1rem' }}>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button
                    onClick={() => handleEditStudent(student)}
                    style={{
                      background: '#3b82f6',
                      color: 'white',
                      border: 'none',
                      padding: '0.5rem',
                      borderRadius: '8px',
                      cursor: 'pointer'
                    }}
                  >
                    <FontAwesomeIcon icon={faEdit} size={16} />
                  </button>
                  <button
                    onClick={() => handleDeleteStudent(student.id)}
                    style={{
                      background: '#ef4444',
                      color: 'white',
                      border: 'none',
                      padding: '0.5rem',
                      borderRadius: '8px',
                      cursor: 'pointer'
                    }}
                  >
                    <FontAwesomeIcon icon={faTrash} size={16} />
                  </button>
                </div>
              </td> */}
            </tr>
          ))}
        </tbody>
      </table>
    </div>




    {/* Student Form Modal */}
    {showStudentForm && (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0, 0, 0, 0.6)',
        backdropFilter: 'blur(5px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000
      }}>
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          borderRadius: '20px',
          padding: '2rem',
          width: '500px',
          maxWidth: '90vw',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)'
        }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: '600', color: '#2d3748', marginBottom: '1.5rem' }}>
            {editingStudent ? 'Edit Student' : 'Add New Student'}
          </h3>
          <div style={{ display: 'grid', gap: '1rem' }}>
            <input
              type="text"
              placeholder="Full Name"
              value={studentForm.fullname}
              onChange={(e) => setStudentForm({...studentForm, fullname: e.target.value})}
              style={{
                padding: '0.75rem',
                border: '1px solid #d1d5db',
                borderRadius: '8px',
                fontSize: '1rem',
                outline: 'none'
              }}
            />
            <input
              type="email"
              placeholder="Email Address"
              value={studentForm.email}
              onChange={(e) => setStudentForm({...studentForm, email: e.target.value})}
              style={{
                padding: '0.75rem',
                border: '1px solid #d1d5db',
                borderRadius: '8px',
                fontSize: '1rem',
                outline: 'none'
              }}
            />
            <input
              type="text"
              placeholder="Course"
              value={studentForm.course}
              onChange={(e) => setStudentForm({...studentForm, course: e.target.value})}
              style={{
                padding: '0.75rem',
                border: '1px solid #d1d5db',
                borderRadius: '8px',
                fontSize: '1rem',
                outline: 'none'
              }}
            />
            <input
              type="text"
              placeholder="College ID"
              value={studentForm.college_id}
              onChange={(e) => setStudentForm({...studentForm, college_id: e.target.value})}
              style={{
                padding: '0.75rem',
                border: '1px solid #d1d5db',
                borderRadius: '8px',
                fontSize: '1rem',
                outline: 'none'
              }}
            />
             <input
              type="text"
              placeholder="Password"
              value={studentForm.password}
              onChange={(e) => setStudentForm({...studentForm, password: e.target.value})}
              style={{
                padding: '0.75rem',
                border: '1px solid #d1d5db',
                borderRadius: '8px',
                fontSize: '1rem',
                outline: 'none'
              }}
            />
          </div>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
            <button
              onClick={handleAddStudent}
              style={{
                flex: 1,
                background: 'linear-gradient(135deg, #4ade80, #22c55e)',
                color: 'white',
                border: 'none',
                padding: '0.75rem',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              {editingStudent ? 'Update' : 'Add'} Student
            </button>
            <button
              onClick={() => {
                setShowStudentForm(false);
                resetStudentForm();
              }}
              style={{
                flex: 1,
                background: '#6b7280',
                color: 'white',
                border: 'none',
                padding: '0.75rem',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    )}
  </div>
  )
}

export default Students