import axios from 'axios'
import React, { useState, useEffect } from 'react'
import './card.css'

function EditUser({ user, users, setUsers, onClose }) {
    const [data, setData] = useState({
        name: '',
        username: '',
        email: '',
        phone: ''
    });

    // Populate form with existing user data when component mounts
    useEffect(() => {
        if (user) {
            setData({
                name: user.name || '',
                username: user.username || '',
                email: user.email || '',
                phone: user.phone || ''
            });
        }
    }, [user]);

    const handleSubmit = (e) => {
        e.preventDefault();
        axios
            .put(`https://jsonplaceholder.typicode.com/users/${user.id}`, data)
            .then((response) => {
                // Update the user in the local state
                setUsers(users.map(u => u.id === user.id ? { ...u, ...data } : u));
                onClose(); // Close the popup
            })
            .catch((error) => {
                console.error('Error updating user:', error);
                // Even if API fails, update local state for demo purposes
                setUsers(users.map(u => u.id === user.id ? { ...u, ...data } : u));
                onClose();
            });
    };

    return (
        <>
            <center>
                <div className='card'>
                    <h3>Edit User</h3>
                    <form onSubmit={handleSubmit}>
                        <div className='val'>
                            <label><b>Enter the Name:</b></label><br />
                            <input 
                                type='text' 
                                name='name' 
                                value={data.name} 
                                placeholder='Name../' 
                                onChange={(e) => setData({ ...data, name: e.target.value })} 
                                required
                            />
                            <br />
                            <label><b>UserName:</b></label>
                            <input 
                                type='text' 
                                name='username' 
                                value={data.username} 
                                placeholder='UserName../' 
                                onChange={(e) => setData({ ...data, username: e.target.value })} 
                                required
                            />
                            <br />
                            <label><b>Email:</b></label>
                            <input 
                                type='email' 
                                name='email' 
                                value={data.email} 
                                placeholder='Email../' 
                                onChange={(e) => setData({ ...data, email: e.target.value })} 
                                required
                            />
                            <br />
                            <label><b>Phone:</b></label>
                            <input 
                                type='tel' 
                                name='phone' 
                                value={data.phone} 
                                placeholder='Phone../' 
                                onChange={(e) => setData({ ...data, phone: e.target.value })} 
                                required
                            />
                        </div>
                        <br />
                        <div>
                            <button type='submit' className='btn-sub'>Update User</button>
                            <button type='button' className='btn-back' onClick={onClose} style={{ marginLeft: '10px' }}>Cancel</button>
                        </div>
                    </form>
                </div>
            </center>
        </>
    )
}

export default EditUser
