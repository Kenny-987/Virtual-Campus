import React from 'react'

const Notices = () => {
  return (
    <div>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
      <h2 style={{ fontSize: '2rem', fontWeight: '700', color: 'white', margin: 0 }}>Course Management</h2>
      <button
        onClick={() => setShowCourseForm(true)}
        style={{
          background: 'linear-gradient(135deg, #f59e0b, #d97706)',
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
          boxShadow: '0 4px 20px rgba(245, 158, 11, 0.3)',
          transition: 'transform 0.2s ease'
        }}
        onMouseEnter={e => e.target.style.transform = 'translateY(-2px)'}
        onMouseLeave={e => e.target.style.transform = 'translateY(0)'}
      >
        <Plus size={20} />
        Add Course
      </button>
    </div>

    {/* Courses Grid */}
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '1.5rem' }}>
      {courses.map(course => (
        <div key={course.id} style={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          borderRadius: '20px',
          padding: '1.5rem',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          transition: 'transform 0.3s ease, box-shadow 0.3s ease'
        }}
        onMouseEnter={e => {
          e.target.style.transform = 'translateY(-5px)';
          e.target.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
        }}
        onMouseLeave={e => {
          e.target.style.transform = 'translateY(0)';
          e.target.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.1)';
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#2d3748', margin: '0 0 0.5rem 0' }}>{course.name}</h3>
              <p style={{ fontSize: '0.875rem', color: '#718096', margin: 0 }}>{course.department}</p>
            </div>
            <button
              onClick={() => handleDeleteCourse(course.id)}
              style={{
                background: '#ef4444',
                color: 'white',
                border: 'none',
                padding: '0.5rem',
                borderRadius: '8px',
                cursor: 'pointer'
              }}
            >
              <Trash2 size={16} />
            </button>
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <p style={{ fontSize: '0.875rem', color: '#718096', margin: '0.25rem 0' }}>
              <strong>Instructor:</strong> {course.instructor}
            </p>
            <p style={{ fontSize: '0.875rem', color: '#718096', margin: '0.25rem 0' }}>
              <strong>Enrollment:</strong> {course.students}/{course.capacity}
            </p>
          </div>
          <div style={{
            background: `linear-gradient(135deg, ${course.students >= course.capacity ? '#ef4444' : course.students / course.capacity > 0.8 ? '#f59e0b' : '#22c55e'}, ${course.students >= course.capacity ? '#dc2626' : course.students / course.capacity > 0.8 ? '#d97706' : '#16a34a'})`,
            height: '8px',
            borderRadius: '4px',
            marginBottom: '0.75rem',
            overflow: 'hidden'
          }}>
            <div style={{
              background: 'rgba(255, 255, 255, 0.3)',
              height: '100%',
              width: `${Math.min((course.students / course.capacity) * 100, 100)}%`,
              borderRadius: '4px'
            }} />
          </div>
          <div style={{
            background: course.students >= course.capacity ? '#fecaca' : course.students / course.capacity > 0.8 ? '#fed7aa' : '#dcfce7',
            color: course.students >= course.capacity ? '#991b1b' : course.students / course.capacity > 0.8 ? '#9a3412' : '#166534',
            padding: '0.5rem 1rem',
            borderRadius: '20px',
            fontSize: '0.875rem',
            fontWeight: '600',
            textAlign: 'center'
          }}>
            {course.students >= course.capacity ? 'Full' : course.students / course.capacity > 0.8 ? 'Nearly Full' : 'Available'}
          </div>
        </div>
      ))}
    </div>

    {/* Course Form Modal */}
    {showCourseForm && (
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
          <h3 style={{ fontSize: '1.5rem', fontWeight: '600', color: '#2d3748', marginBottom: '1.5rem' }}>Add New Course</h3>
          <div style={{ display: 'grid', gap: '1rem' }}>
            <input
              type="text"
              placeholder="Course Name"
              value={courseForm.name}
              onChange={(e) => setCourseForm({...courseForm, name: e.target.value})}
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
              placeholder="Instructor Name"
              value={courseForm.instructor}
              onChange={(e) => setCourseForm({...courseForm, instructor: e.target.value})}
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
              placeholder="Department"
              value={courseForm.department}
              onChange={(e) => setCourseForm({...courseForm, department: e.target.value})}
              style={{
                padding: '0.75rem',
                border: '1px solid #d1d5db',
                borderRadius: '8px',
                fontSize: '1rem',
                outline: 'none'
              }}
            />
            <input
              type="number"
              placeholder="Course Capacity"
              value={courseForm.capacity}
              onChange={(e) => setCourseForm({...courseForm, capacity: e.target.value})}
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
              onClick={handleAddCourse}
              style={{
                flex: 1,
                background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                color: 'white',
                border: 'none',
                padding: '0.75rem',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Add Course
            </button>
            <button
              onClick={() => {
                setShowCourseForm(false);
                resetCourseForm();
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

export default Notices
