'use client';
import React, {use, useEffect, useState} from 'react'
import { Bell, Calendar, BookOpen, Users, MessageCircle, Settings, User, Home, GraduationCap, Clock, ChevronRight, Plus } from 'lucide-react';
import './assign.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAdd, faPlus, faPlusCircle } from '@fortawesome/free-solid-svg-icons';
import TaskForm from './TaskForm'
import EditTask from './EditTask'

const Assignments = () => {
    const [showForm,setShowForm] = useState(false)
    const [showEditForm, setShowEditForm] = useState(false);
    const [allTasks, setAllTasks] = useState([]);
    const [tasks, setTasks] = useState([]);
    const [selectedTab, setSelectedTab] = useState('all');
    const [selectedTask, setSelectedTask] = useState(null);

useEffect(()=>{
const getTasks = async()=>{
    try {
        const token = localStorage.getItem('token')
        const response = await fetch('http://localhost:3000/user/gettasks',{
            method:'GET',
            headers: {
                'Authorization': `Bearer ${token}`, 
                'Content-Type': 'application/json',
            },
        })
        if(response.ok){
            const data = await response.json()
            console.log('Tasks:', data);
            setAllTasks(data)
        }else{
            console.log('something happened');
        }
    } catch (error) {
        console.error(error)
    }
}
getTasks()
},[])
useEffect(() => {
    if (allTasks.length > 0) {
        filterTasks(selectedTab);
    }
}, [allTasks, selectedTab]);
const filterTasks = (type) => {
    setSelectedTab(type);
    if( type === 'all') {
        setTasks(allTasks);
    }else if(type === 'assignments') {
        setTasks(allTasks.filter(task => task.tag === 'assignment'));
    } else if(type === 'personal') {
        setTasks(allTasks.filter(task => task.tag === 'personal'));
    }else{
        setTasks(allTasks.filter(task => task.status === 'completed'));
    }
}
const handleEdit = (task) => {
    setShowEditForm(true)
    setSelectedTask(task);
}


const handleDelete = async (taskId) => {
    try {
        const token = localStorage.getItem('token')
        const response = await fetch(`http://localhost:3000/user/deletetask/${taskId}`,{
            method:'delete',
            headers: {
                'Authorization': `Bearer ${token}`, 
                'Content-Type': 'application/json',
            },
        })
        if(response.ok){
            setAllTasks((prev) => prev.filter(task => task.id !== taskId));
        }else{
            console.log('something happened');
        }
    } catch (error) {
        console.error(error)
    }

}

const handleMarkComplete = async (taskId) => {
    try {
        const token = localStorage.getItem('token')
        const response = await fetch(`http://localhost:3000/user/marktaskcomplete/${taskId}`,{
            method:'PATCH',
            headers: {
                'Authorization': `Bearer ${token}`, 
                'Content-Type': 'application/json',
            },
        })
        if(response.ok){
            setAllTasks((prev) => prev.map(task => task.id === taskId ? {...task, status: 'completed'} : task));
            alert('Task marked as completed!');
        }else{
            console.log('something happened');
        }
    } catch (error) {
        console.error(error)
    }
}
return (
<>
<div className="tasks">
<div className="tasksheader">
            <h2 className="taskstitle">Assignments & Tasks</h2>
            <button className="button addtask" onClick={()=>setShowForm(true)}><FontAwesomeIcon icon={faPlusCircle} /> Add Assignment/Task</button>
        </div>
{showForm && <TaskForm setShowForm={setShowForm} setTasks={setTasks}/>}
{showEditForm && <EditTask setShowEditForm={setShowEditForm} setTasks={setTasks} selectedTask={selectedTask}/>}

<div className="tabbtns">
    <button className={selectedTab=='all'?'active':''} onClick={()=>filterTasks('all')}>Show All</button>
    <button className={selectedTab=='assignments'?'active':''} onClick={()=>filterTasks('assignments')}>Assignments</button>
    <button className={selectedTab=='personal'?'active':''} onClick={()=>filterTasks('personal')}>Personal Tasks</button>
    <button className={selectedTab=='completed'?'active':''} onClick={()=>filterTasks('completed')}>Completed Tasks</button>
</div>

<div className="tasklist">
{tasks && tasks.map((task, index) => (
        <div className="task" key={index}>
            <div className="task-info">
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            {task.module_name && <p>Module: {task.module_name}</p>}
            <span className="task-date">{new Date(task.due_date).toLocaleDateString()}</span>
            <span className={`task-status ${task.status.replace(/\s+/g, '').toLowerCase()}`}>
            {task.status}
            </span>
            </div>
            <div className="actions">
                <button className='edit' onClick={()=>handleEdit(task)}>Edit</button>
                {task.status !== 'completed' && <button className='complete' onClick={()=>handleMarkComplete(task.id)}>Mark Complete</button>}
                <button className='delete' onClick={()=>handleDelete(task.id)}>Delete</button>
            </div>
        </div>
    ))}
</div>
</div>
</>
)


}

export default Assignments
