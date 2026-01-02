'use client'
import React, { useState,useEffect } from 'react';
import { Plus, Trash2, Users, FileText, Settings, Bell, Search, Filter, Eye } from 'lucide-react';
import { useRouter } from 'next/navigation';

const Admin= () => {
const router = useRouter()

  useEffect(()=>{
    const token = localStorage.getItem("token",);
    if (!token) {
      router.push('/admindash/adminauth/login');
    } else  {
      router.push('/admindash/dash');
    }
  },[])

  return (
 <div>

 </div>
  );
};

export default Admin;