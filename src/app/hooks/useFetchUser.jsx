'use client'
import React, { useEffect } from 'react'
import useUserStore from '../store/useUserStore'


const FetchUser = () => {
    
    useEffect(() => {
        const token = localStorage.getItem('token')
        if(token){
            const fetchUser = async () => {

                try {
                    const response = await fetch('http://localhost:3000/user/data', {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${token}`, 
                        'Content-Type': 'application/json',
                    },
                    });
                
                    if (!response.ok) {
                    console.log('cant fetch');
                    return;
                    }
                    const data = await response.json();
                    useUserStore.getState().setUser(data);
                } catch (error) {
                    console.error('There was a problem with the fetch operation:', error);
                }
            };
    
            fetchUser();
        }

    }, []);

return null;
}

export default FetchUser
