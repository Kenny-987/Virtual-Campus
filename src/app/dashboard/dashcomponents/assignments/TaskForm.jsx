'use client'
import React, { useState } from 'react';
import './taskform.css'

const TaskForm = ({setShowForm,setTasks}) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    dueDate: '',
    module_name: '',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Task title is required';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }
    
    if (!formData.dueDate) {
      newErrors.dueDate = 'Due date is required';
    }
    
    
    return newErrors;
  };

  const [type,setType]=useState("assignment")

  const handleSubmit = async(e) => {
    e.preventDefault();
    
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    try {
        const token = localStorage.getItem('token')
        const response = await fetch('http://localhost:3000/user/addtask',{
            method:'POST',
            headers: {
                'Authorization': `Bearer ${token}`, 
                'Content-Type': 'application/json',
            },
            body:JSON.stringify({...formData,type})
        })
        if(response.ok){
            const data = await response.json()
            console.log('Task submitted:', data);
            setTasks(data); 
            alert('Task added successfully!');
            setErrors({});
            setShowForm(false)
        }else{
            console.log('something happened');
            
        }
        
        

    } catch (error) {
        console.error(error)
    }

  };




  return (
    <div className="overlay">
            <div className="task-form-container">
      <div className="form-header">
        <h2>Add New Task</h2>
        <p>Fill in the details to create a new task or assignment</p>
        <div className="task-options">
            <div className="task-option">
            <p>Assignment</p>
            <input type="radio"
             value='assignment' name='type' 
             checked={type === "assignment"}
             onChange={(e)=>setType(e.target.value)}/>
            </div>
            <div className="task-option">
            <p>Personal Task</p>
            <input type="radio" value='personal' name='type' onChange={(e)=>setType(e.target.value)}/>
            </div>
        </div>
        
      </div>
      <form onSubmit={handleSubmit} className="task-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="title">Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder={type=='assignment'?"Assignment 1": "Enter task title here"}
              className={errors.title ? 'error' : ''}
            />
            {errors.title && <span className="error-message">{errors.title}</span>}
          </div>
          {type == 'assignment' && 
                    <div className="form-group">
                    <label htmlFor="module">Module/Subject</label>
                    <input
                      type="text"
                      id="module"
                      name="module_name"
                      value={formData.module_name}
                      onChange={handleChange}
                      placeholder="ESD"
                      className={errors.module_name ? 'error' : ''}
                    />
                    {errors.module_name && <span className="error-message">{errors.module_name}</span>}
                  </div>}

        </div>

        <div className="form-group">
          <label htmlFor="description">Description *</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe the task in detail"
            rows={4}
            className={errors.description ? 'error' : ''}
          />
          {errors.description && <span className="error-message">{errors.description}</span>}
        </div>



        <div className="form-row">
          <div className="form-group">
            <label htmlFor="dueDate">Due Date *</label>
            <input
              type="date"
              id="dueDate"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
              className={errors.dueDate ? 'error' : ''}
            />
            {errors.dueDate && <span className="error-message">{errors.dueDate}</span>}
          </div>
          
        </div>

        <div className="form-actions">
          <button type="button" onClick={()=>setShowForm(false)} className="btn btn-secondary">
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            Add Task
          </button>
        </div>
      </form>
    </div>
    </div>

  );
};

export default TaskForm;